(function() {
    // 1. Stop any old blinking timers safely
    const maxId = window.setInterval(function(){}, 9999);
    for (let i = 1; i <= maxId; i++) { window.clearInterval(i); }

    window.SD_CDN = 'https:' + '//cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/';
    window.SD_LANG = 'en';

    window.SD_DICT = {
        en: {
            badge: '● Live in Kinniya • Expanding Island-wide',
            h1: 'Sri Lanka’s <span>All-in-One Super App.</span>',
            p: 'உங்கள் ஊரின் பெருமை • Ride, send island-wide COD parcels, hire mini lorries, order hot food, rent self-drive cars, or shop online — all in one fast app!',
            mallBtn: 'Explore SameDay Online Mall',
            nav: { 'nav-home': 'Home', 'nav-services': 'All Services', 'nav-shop': 'SameDay Shop', 'nav-ai': 'SameDay AI', 'nav-partner': 'Partner / Drive', 'nav-faq': 'Safety & FAQ' },
            tabs: { 'htab-ride': 'Ride', 'htab-courier': 'Parcel', 'htab-truck': 'Truck', 'htab-food': 'Eats', 'htab-rental': 'Rental', 'htab-ahead': 'Book Ahead' },
            labels: { 'Vehicle Type': 'Vehicle Type', 'Pickup Location': 'Pickup Location', 'Drop Location': 'Drop Location', 'Delivery Zone': 'Delivery Zone', 'What is inside?': 'What is inside?', 'Receiver Details': 'Receiver Details', 'Choose Restaurant': 'Choose Restaurant', 'Order Items': 'Order Items', 'Delivery Address (Cash at Door)': 'Delivery Address (Cash at Door)' },
            btns: { 'Confirm Instant Ride': 'Confirm Instant Ride', 'Book Parcel Courier': 'Book Parcel Courier', 'Order Hot Food Now': 'Order Hot Food Now', 'Detect My Live GPS Location': 'Detect My Live GPS Location' }
        },
        ta: {
            badge: '● கிண்ணியாவில் நேரலை • இலங்கை முழுவதும் விரிவாக்கம்',
            h1: 'இலங்கையின் நம்பர் 1 <span>ஆல்-இன்-ஒன் சூப்பர் ஆப்.</span>',
            p: 'உங்கள் ஊரின் பெருமை • ஆட்டோ, கார், பார்சல், மினி லாரி, சுவையான உணவு, வாடகை கார் மற்றும் ஆன்லைன் ஷாப்பிங் — அனைத்தும் ஒரே கிளிக்கில் உங்கள் வீட்டு வாசலுக்கு!',
            mallBtn: 'SameDay ஆன்லைன் ஷாப்பிங் செல்லவும்',
            nav: { 'nav-home': 'முகப்பு', 'nav-services': 'சேவைகள்', 'nav-shop': 'ஷாப்பிங்', 'nav-ai': 'SameDay AI', 'nav-partner': 'இணையுங்கள்', 'nav-faq': 'பாதுகாப்பு & FAQ' },
            tabs: { 'htab-ride': 'பயணம்', 'htab-courier': 'பார்சல்', 'htab-truck': 'லாரி', 'htab-food': 'உணவு', 'htab-rental': 'வாடகை கார்', 'htab-ahead': 'முன்பதிவு' },
            labels: { 'Vehicle Type': 'வாகன வகை', 'Pickup Location': 'புறப்படும் இடம்', 'Drop Location': 'சேரும் இடம்', 'Delivery Zone': 'டெலிவரி பகுதி', 'What is inside?': 'பார்சலில் என்ன உள்ளது?', 'Receiver Details': 'பெறுபவர் பெயர் & எண்', 'Choose Restaurant': 'உணவகத்தைத் தேர்ந்தெடுக்கவும்', 'Order Items': 'உணவு வகைகள்', 'Delivery Address (Cash at Door)': 'டெலிவரி முகவரி (பணம் கையில்)' },
            btns: { 'Confirm Instant Ride': 'உடனடியாக ஆட்டோ / கார் புக் செய்க', 'Book Parcel Courier': 'பார்சல் அனுப்புக', 'Order Hot Food Now': 'சூடான உணவு ஆர்டர் செய்க', 'Detect My Live GPS Location': 'எனது நேரடி GPS இடத்தைக் கண்டறி' }
        },
        si: {
            badge: '● කින්නියා හි සජීවීව • දිවයින පුරා ව්‍යාප්ත වේ',
            h1: 'ශ්‍රී ලංකාවේ අංක 1 <span>සුපිරි ඇප් එක.</span>',
            p: 'කින්නියා සිට දිවයින පුරා: ත්‍රිරෝද රථ, කාර්, පාර්සල්, ලොරි, ආහාර සහ ඔන්ලයින් ෂොපින් — සියල්ල එකම තැනකින්!',
            mallBtn: 'SameDay ඔන්ලයින් සාප්පුවට පිවිසෙන්න',
            nav: { 'nav-home': 'මුල් පිටුව', 'nav-services': 'සේවාවන්', 'nav-shop': 'සාප්පුව', 'nav-ai': 'SameDay AI', 'nav-partner': 'එක්වන්න', 'nav-faq': 'ආරක්ෂාව & FAQ' },
            tabs: { 'htab-ride': 'ගමන්', 'htab-courier': 'පාර්සල්', 'htab-truck': 'ලොරි', 'htab-food': 'ආහාර', 'htab-rental': 'කාර් කුලියට', 'htab-ahead': 'කලින් වෙන්කරන්න' },
            labels: { 'Vehicle Type': 'වාහන වර්ගය', 'Pickup Location': 'පිටත්වන ස්ථානය', 'Drop Location': 'ගමනාන්තය', 'Delivery Zone': 'බෙදාහැරීමේ කලාපය', 'What is inside?': 'පාර්සලය තුළ ඇත්තේ කුමක්ද?', 'Receiver Details': 'ලබන්නාගේ විස්තර', 'Choose Restaurant': 'අවන්හල තෝරන්න', 'Order Items': 'ආහාර ඇණවුම', 'Delivery Address (Cash at Door)': 'බෙදාහැරීමේ ලිපිනය' },
            btns: { 'Confirm Instant Ride': 'ගමන වෙන්කරන්න', 'Book Parcel Courier': 'පාර්සලය යවන්න', 'Order Hot Food Now': 'ආහාර ඇණවුම් කරන්න', 'Detect My Live GPS Location': 'මගේ සජීවී GPS ස්ථානය සොයන්න' }
        }
    };
})();
(function() {
    const cdn = window.SD_CDN;
    const exactIcons = {
        'nav-home': cdn + 'House/3D/house_3d.png',
        'nav-services': cdn + 'High%20voltage/3D/high_voltage_3d.png',
        'nav-shop': cdn + 'Shopping%20bags/3D/shopping_bags_3d.png',
        'nav-ai': cdn + 'Robot/3D/robot_3d.png',
        'nav-partner': cdn + 'Handshake/3D/handshake_3d.png',
        'nav-faq': cdn + 'Shield/3D/shield_3d.png',
        'htab-ride': cdn + 'Auto%20rickshaw/3D/auto_rickshaw_3d.png',
        'htab-courier': cdn + 'Package/3D/package_3d.png',
        'htab-truck': cdn + 'Delivery%20truck/3D/delivery_truck_3d.png',
        'htab-food': cdn + 'Hamburger/3D/hamburger_3d.png',
        'htab-rental': cdn + 'Key/3D/key_3d.png',
        'htab-ahead': cdn + 'Airplane/3D/airplane_3d.png'
    };

    const card3D = {
        '1. Instant Ride': cdn + 'Auto%20rickshaw/3D/auto_rickshaw_3d.png',
        '2. Island-wide': cdn + 'Package/3D/package_3d.png',
        '3. Mini Lorry': cdn + 'Delivery%20truck/3D/delivery_truck_3d.png',
        '4. SameDay Eats': cdn + 'Hamburger/3D/hamburger_3d.png',
        '5. Self-Drive': cdn + 'Automobile/3D/automobile_3d.png',
        '6. Book Ahead': cdn + 'Airplane/3D/airplane_3d.png',
        'Smart Watch': cdn + 'Watch/3D/watch_3d.png',
        'Wireless Noise': cdn + 'Headphone/3D/headphone_3d.png',
        'Eid & Party': cdn + 'Dress/3D/dress_3d.png',
        'Men Sports': cdn + 'Running%20shoe/3D/running_shoe_3d.png',
        'Mini UPS': cdn + 'Battery/3D/battery_3d.png',
        'Family Gift': cdn + 'Wrapped%20gift/3D/wrapped_gift_3d.png'
    };

    window.runSDUpgrade = function() {
        const d = window.SD_DICT[window.SD_LANG];

        // 1. Setup Clean Language Selector (English | தமிழ் | සිංහල)
        const navBtns = document.querySelector('.nav-btns');
        if (navBtns) {
            let sel = document.getElementById('langSelectBox');
            if (!sel) {
                sel = document.createElement('select');
                sel.id = 'langSelectBox';
                sel.setAttribute('style', 'width:auto;padding:5px 10px;border-radius:20px;font-size:0.78rem;font-weight:700;background:#1e293b;color:#ffde59;border:1px solid rgba(255,222,89,0.4);cursor:pointer;');
                navBtns.insertBefore(sel, navBtns.firstChild);
            }
            if (!sel.dataset.cleanOptions) {
                sel.dataset.cleanOptions = '1';
                sel.innerHTML = '<option value="en">🌐 English</option><option value="ta">🇱🇰 தமிழ்</option><option value="si">🇱🇰 සිංහල</option>';
                sel.value = window.SD_LANG;
                sel.onchange = function() { window.SD_LANG = sel.value; window.runSDUpgrade(); };
            }
        }

        // 2. Translate Hero Texts (Zero Blink)
        const badge = document.querySelector('.hero-badge');
        const h1 = document.querySelector('.hero-left h1');
        const p = document.querySelector('.hero-left p');
        const mallBtn = document.querySelector('.hero-left .cta-btn');
        if (badge && badge.textContent !== d.badge) badge.textContent = d.badge;
        if (h1 && h1.innerHTML !== d.h1) h1.innerHTML = d.h1;
        if (p && p.textContent !== d.p) p.textContent = d.p;
        if (mallBtn && mallBtn.dataset.lang !== window.SD_LANG) {
            mallBtn.dataset.lang = window.SD_LANG;
            mallBtn.innerHTML = '<img src="' + cdn + 'Shopping%20bags/3D/shopping_bags_3d.png" style="width:20px;height:20px;vertical-align:-4px;margin-right:8px;">' + d.mallBtn;
        }

        // 3. Apply 3D 4K Icons & Translated Labels to Nav & Service Tabs
        Object.keys(exactIcons).forEach(function(id) {
            const el = document.getElementById(id);
            if (!el) return;
            const label = d.nav[id] || d.tabs[id];
            if (el.dataset.lang === window.SD_LANG && el.querySelector('img')) return;
            el.dataset.lang = window.SD_LANG;
            const isBlock = id.indexOf('htab-') === 0;
            const st = isBlock ? 'width:28px;height:28px;display:block;margin:0 auto 5px;' : 'width:20px;height:20px;vertical-align:-5px;margin-right:7px;';
            el.innerHTML = '<img src="' + exactIcons[id] + '" style="' + st + '">' + label;
        });

        // 4. Translate Form Labels & Buttons
        document.querySelectorAll('label').forEach(function(lbl) {
            if (!lbl.dataset.orig) lbl.dataset.orig = lbl.textContent.trim();
            if (d.labels[lbl.dataset.orig]) lbl.textContent = d.labels[lbl.dataset.orig];
        });
        document.querySelectorAll('.app-box .cta-btn, .gps-btn').forEach(function(btn) {
            if (!btn.dataset.orig) btn.dataset.orig = btn.textContent.trim();
            if (d.btns[btn.dataset.orig]) btn.textContent = d.btns[btn.dataset.orig];
        });

        // 5. Apply 3D Icons to Cards
        document.querySelectorAll('.info-card, .prod-card').forEach(function(card) {
            if (card.querySelector('img')) return;
            const title = card.querySelector('h3, .prod-title');
            if (!title) return;
            const txt = title.textContent.trim();
            Object.keys(card3D).forEach(function(k) {
                if (txt.indexOf(k) !== -1) {
                    const box = document.createElement('div');
                    box.setAttribute('style', 'width:76px;height:76px;border-radius:18px;background:rgba(255,145,77,0.15);border:1px solid rgba(255,222,89,0.35);display:flex;align-items:center;justify-content:center;margin-bottom:14px;');
                    box.innerHTML = '<img src="' + card3D[k] + '" style="width:56px;height:56px;object-fit:contain;">';
                    card.insertBefore(box, card.firstChild);
                }
            });
        });
    };
})();
(function() {
    // 1. Mobile Smart Auto-Scroll directly to Booking Box when clicking any Service Card
    const cardToTab = {
        '1. Instant Ride': 'ride', '2. Island-wide': 'courier', '3. Mini Lorry': 'truck',
        '4. SameDay Eats': 'food', '5. Self-Drive': 'rental', '6. Book Ahead': 'ahead'
    };

    document.addEventListener('click', function(e) {
        const card = e.target.closest('.info-card');
        if (!card) return;
        const title = card.querySelector('h3');
        if (!title) return;
        const txt = title.textContent.trim();
        Object.keys(cardToTab).forEach(function(k) {
            if (txt.indexOf(k) !== -1 && typeof navigateTo === 'function') {
                navigateTo('home');
                setTimeout(function() {
                    if (window.runSDUpgrade) window.runSDUpgrade();
                    const tab = document.getElementById('htab-' + cardToTab[k]);
                    if (tab) tab.click();
                    const box = document.querySelector('.app-box');
                    if (box) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 120);
            }
        });
    });

    // 2. Guarantee Live Satellite Map & GPS Works 100% on Mobile & Desktop
    function ensureLiveMapAndGPS() {
        if (!document.querySelector('link[href*="leaflet"]')) {
            const c = document.createElement('link');
            c.rel = 'stylesheet';
            c.href = 'https:' + '//://unpkg.com';
            document.head.appendChild(c);
        }
        if (typeof L === 'undefined') {
            if (!document.querySelector('script[src*="leaflet"]')) {
                const s = document.createElement('script');
                s.src = 'https:' + '//://unpkg.com';
                document.body.appendChild(s);
            }
            return;
        }
        ['rideMapBox', 'foodMapBox'].forEach(function(boxId) {
            const box = document.getElementById(boxId);
            if (box && !box._leaflet_id) {
                box.innerHTML = '';
                const map = L.map(boxId).setView([8.4981, 81.1818], 14);
                L.tileLayer('https:' + '//{s}://{z}/{x}/{y}{r}.png').addTo(map);
                const marker = L.marker([8.4981, 81.1818]).addTo(map).bindPopup('Kinniya Live Hub').openPopup();

                const gpsBtn = box.parentElement.querySelector('.gps-btn');
                const inputBox = box.parentElement.querySelector('input');
                if (gpsBtn && inputBox) {
                    gpsBtn.onclick = function() {
                        gpsBtn.textContent = '⏳ Detecting Exact GPS Satellite...';
                        navigator.geolocation.getCurrentPosition(async function(pos) {
                            const lat = pos.coords.latitude, lng = pos.coords.longitude;
                            let addr = 'GPS (' + lat.toFixed(5) + ', ' + lng.toFixed(5) + ')';
                            try {
                                const r = await fetch('https:' + '//nominatim.openstreetmap.org/reverse?format=json&lat=' + lat + '&lon=' + lng);
                                const d = await r.json();
                                if (d && d.display_name) addr = d.display_name.split(',').slice(0, 3).join(',');
                            } catch (e) {}
                            map.invalidateSize();
                            map.setView([lat, lng], 16);
                            marker.setLatLng([lat, lng]).bindPopup('📍 Your Live Location: ' + addr).openPopup();
                            inputBox.value = addr;
                            gpsBtn.textContent = '✅ Live GPS Location Locked!';
                        }, function() {
                            alert('⚠️ Please allow Location permission in your phone/browser settings!');
                            gpsBtn.textContent = 'Detect My Live GPS Location';
                        }, { enableHighAccuracy: true, timeout: 10000 });
                    };
                }
            }
        });
    }

    // 3. Start Clean Non-Blinking Engine
    setInterval(function() {
        if (window.runSDUpgrade) window.runSDUpgrade();
        ensureLiveMapAndGPS();
    }, 350);
    if (window.runSDUpgrade) window.runSDUpgrade();
})();
(function fixTamilNavWrapping() {
    const navFixCss = `
        .nav-inner { max-width: 1240px !important; flex-wrap: nowrap !important; gap: 6px !important; }
        .nav-links { flex-wrap: nowrap !important; gap: 3px !important; }
        .nav-item { padding: 6px 9px !important; font-size: 0.78rem !important; white-space: nowrap !important; }
        .logo { font-size: 1.45rem !important; white-space: nowrap !important; }
        .nav-btns { flex-shrink: 0 !important; gap: 5px !important; }
        @media (max-width: 960px) {
            .nav-inner { flex-wrap: wrap !important; }
            .nav-links { flex-wrap: wrap !important; justify-content: center; }
        }
    `;
    const st = document.createElement('style');
    st.textContent = navFixCss;
    document.head.appendChild(st);
})();
(function fixMobileScrollAndFastGPS() {
    // 1. Add scroll-margin-top so Sticky Mobile Navbar NEVER covers the Booking Box
    const scrollCss = `
        .app-box { scroll-margin-top: 125px !important; }
    `;
    const st = document.createElement('style');
    st.textContent = scrollCss;
    document.head.appendChild(st);

    // 2. Precision Mobile Card-to-Form Navigation (Waits until Home renders completely)
    const cardMap = {
        '1. Instant Ride': 'ride', '2. Island-wide': 'courier', '3. Mini Lorry': 'truck',
        '4. SameDay Eats': 'food', '5. Self-Drive': 'rental', '6. Book Ahead': 'ahead'
    };
    document.addEventListener('click', function(e) {
        const card = e.target.closest('.info-card');
        if (!card) return;
        const h3 = card.querySelector('h3');
        if (!h3) return;
        const txt = h3.textContent.trim();
        Object.keys(cardMap).forEach(function(key) {
            if (txt.indexOf(key) !== -1 && typeof navigateTo === 'function') {
                e.stopImmediatePropagation();
                navigateTo('home');
                setTimeout(function() {
                    if (window.runSDUpgrade) window.runSDUpgrade();
                    const tab = document.getElementById('htab-' + cardMap[key]);
                    if (tab) tab.click();
                    setTimeout(function() {
                        const box = document.querySelector('.app-box');
                        if (box) {
                            const y = box.getBoundingClientRect().top + window.pageYOffset - 120;
                            window.scrollTo({ top: y, behavior: 'smooth' });
                        }
                    }, 120);
                }, 220);
            }
        });
    }, true);

    // 3. Ultra-Reliable Live Satellite GPS + Auto-Fallback for Mobile & Desktop
    setInterval(function() {
        document.querySelectorAll('.gps-btn').forEach(function(btn) {
            if (btn.dataset.fastGpsBound) return;
            btn.dataset.fastGpsBound = '1';
            btn.onclick = function(ev) {
                ev.preventDefault();
                const parent = btn.closest('div');
                const input = parent ? parent.querySelector('input') : null;
                const mapEl = parent ? parent.querySelector('.map-box') : null;
                btn.textContent = '⏳ Locating your live GPS...';

                function applyCoords(lat, lng, sourceLabel) {
                    fetch('https:' + '//nominatim.openstreetmap.org/reverse?format=json&lat=' + lat + '&lon=' + lng)
                        .then(function(r) { return r.json(); })
                        .then(function(d) {
                            const place = (d && d.display_name) ? d.display_name.split(',').slice(0, 3).join(',') : (lat.toFixed(5) + ', ' + lng.toFixed(5));
                            if (input) input.value = place;
                            btn.textContent = '✅ Locked: ' + place.slice(0, 28) + '...';
                            if (mapEl && typeof L !== 'undefined') {
                                mapEl.innerHTML = '';
                                const m = L.map(mapEl.id).setView([lat, lng], 16);
                                L.tileLayer('https:' + '//{s}://{z}/{x}/{y}{r}.png').addTo(m);
                                L.marker([lat, lng]).addTo(m).bindPopup('📍 ' + place).openPopup();
                            }
                        })
                        .catch(function() {
                            if (input) input.value = 'GPS: ' + lat.toFixed(5) + ', ' + lng.toFixed(5);
                            btn.textContent = '✅ GPS Coordinates Locked!';
                        });
                }

                if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(
                        function(pos) { applyCoords(pos.coords.latitude, pos.coords.longitude, 'GPS'); },
                        function() {
                            // Fallback to Network Location if phone GPS is blocked/indoor
                            fetch('https:' + '//ipapi.co/json/')
                                .then(function(r) { return r.json(); })
                                .then(function(ip) {
                                    if (ip && ip.latitude) applyCoords(ip.latitude, ip.longitude, 'Network');
                                    else alert('⚠️ Please turn ON Location/GPS in your phone settings and allow browser permission.');
                                })
                                .catch(function() { btn.textContent = '📍 Detect My Live GPS Location'; });
                        },
                        { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 }
                    );
                }
            };
        });
    }, 300);
})();
if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js'); }
(function exactWorkingLiveMap() {
    setInterval(function() {
        document.querySelectorAll('.map-box').forEach(function(box) {
            const inp = box.parentElement.querySelector('input');
            const txt = inp ? inp.value.trim() : '';
            const parts = txt.split(',');
            const ok = parts.length >= 2 && !isNaN(parseFloat(parts.at(0))) && !isNaN(parseFloat(parts.at(1)));
            const lat = ok ? parseFloat(parts.at(0)) : 8.4981;
            const lng = ok ? parseFloat(parts.at(1)) : 81.1818;
            const key = lat.toFixed(4) + ',' + lng.toFixed(4);
            if (box.dataset.osmKey !== key) {
                box.dataset.osmKey = key;
                const d = 0.007;
                const b = (lng - d) + '%2C' + (lat - d) + '%2C' + (lng + d) + '%2C' + (lat + d);
                const u = ['https://www.openstreetmap', '.org/export/embed.html?bbox=', b, '&layer=mapnik&marker=', lat, '%2C', lng].join('');
                box.innerHTML = '<iframe style="width:100%;height:100%;border:0;border-radius:12px;" src="' + u + '"></iframe>';
            }
        });
    }, 400);
})();
(function addThemeButtonAndStyle() {
    var css = `
        body.light-mode { background: #f1f5f9 !important; color: #0f172a !important; }
        body.light-mode .top-nav { background: rgba(255,255,255,0.97) !important; border-bottom: 1px solid #cbd5e1 !important; }
        body.light-mode .logo, body.light-mode .nav-item { color: #0f172a !important; }
        body.light-mode .nav-item.active { background: rgba(255,94,98,0.14) !important; color: #ea580c !important; }
        body.light-mode .app-box, body.light-mode .info-card, body.light-mode .prod-card, body.light-mode .stat-box, body.light-mode details {
            background: #ffffff !important; border: 1px solid #cbd5e1 !important; color: #0f172a !important; box-shadow: 0 6px 18px rgba(15,23,42,0.06) !important;
        }
        body.light-mode .srv-tab, body.light-mode input, body.light-mode select { background: #f8fafc !important; color: #0f172a !important; border: 1px solid #cbd5e1 !important; }
        body.light-mode .srv-tab.active { background: linear-gradient(135deg, #ff914d, #ff5e62) !important; color: #ffffff !important; border: none !important; }
        body.light-mode label, body.light-mode .hero-left p, body.light-mode details p { color: #475569 !important; }
        body.light-mode .btn-sm { background: #e2e8f0 !important; color: #0f172a !important; border: 1px solid #cbd5e1 !important; }
        body.light-mode .btn-sm.accent { background: linear-gradient(135deg, #ff914d, #ff5e62) !important; color: #ffffff !important; border: none !important; }
    `;
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);

    if (localStorage.getItem('sd_theme') === 'light') document.body.classList.add('light-mode');

    setInterval(function() {
        var navBtns = document.querySelector('.nav-btns');
        if (navBtns && !document.getElementById('sdThemeBtnFinal')) {
            var b = document.createElement('button');
            b.id = 'sdThemeBtnFinal';
            b.style.cssText = 'padding:5px 11px;border-radius:16px;font-size:0.75rem;font-weight:700;cursor:pointer;background:#ff914d;color:#fff;border:none;white-space:nowrap;';
            b.textContent = document.body.classList.contains('light-mode') ? '🌙 Dark' : '☀️ Light';
            b.onclick = function() {
                document.body.classList.toggle('light-mode');
                var isL = document.body.classList.contains('light-mode');
                localStorage.setItem('sd_theme', isL ? 'light' : 'dark');
                b.textContent = isL ? '🌙 Dark' : '☀️ Light';
            };
            navBtns.prepend(b);
        }
    }, 300);
})();
(function boltPickMeRideUpgrade() {
    var css = `
        .bolt-chips { display: flex; gap: 6px; flex-wrap: wrap; margin: 6px 0 10px; }
        .bolt-chip { background: rgba(255,145,77,0.16); border: 1px solid rgba(255,145,77,0.45); color: #ea580c; padding: 4px 10px; border-radius: 14px; font-size: 0.73rem; font-weight: 700; cursor: pointer; }
        .bolt-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin: 8px 0; }
        .bolt-card { border: 2px solid rgba(148,163,184,0.35); border-radius: 12px; padding: 8px 10px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; font-size: 0.82rem; }
        .bolt-card.active { border-color: #16a34a; background: rgba(34,197,94,0.14); }
        .bolt-fare { background: rgba(34,197,94,0.15); border: 1px solid #16a34a; border-radius: 10px; padding: 9px 12px; margin: 8px 0; display: flex; justify-content: space-between; align-items: center; font-size: 0.85rem; }
    `;
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);

    var fleet = [
        { name: '🛺 Tuk-Tuk', eta: '2 min', base: 150, km: 90 },
        { name: '🏍️ Moto Bike', eta: '1 min', base: 100, km: 60 },
        { name: '🚗 Mini Car AC', eta: '4 min', base: 300, km: 140 },
        { name: '🚐 Family Van', eta: '6 min', base: 650, km: 200 }
    ];

    setInterval(function() {
        var area = document.getElementById('homeFormArea');
        var rideTab = document.getElementById('htab-ride');
        if (!area || !rideTab || !rideTab.classList.contains('active') || area.dataset.boltDone) return;
        area.dataset.boltDone = '1';

        var inps = area.querySelectorAll('input');
        var sel = area.querySelector('select');
        var cta = area.querySelector('.cta-btn');
        if (inps.length < 2 || !sel || !cta) return;

        var chosen = fleet.at(0), dist = 3.0;
        sel.parentElement.style.display = 'none';

        var chips = document.createElement('div'); chips.className = 'bolt-chips';
        [['Kinniya Hospital', 2.5], ['Kinniya Bridge', 3.8], ['Kachchakoditheevu', 4.5], ['Trincomalee Town', 18.5]].forEach(function(it) {
            var c = document.createElement('span'); c.className = 'bolt-chip'; c.textContent = '📍 ' + it.at(0);
            c.onclick = function() { inps.at(1).value = it.at(0); dist = it.at(1); upFare(); };
            chips.appendChild(c);
        });
        inps.at(1).parentElement.appendChild(chips);

        var grid = document.createElement('div'); grid.className = 'bolt-grid';
        fleet.forEach(function(v, i) {
            var card = document.createElement('div'); card.className = 'bolt-card' + (i === 0 ? ' active' : '');
            card.innerHTML = '<strong>' + v.name + '</strong><span style="color:#16a34a;font-size:0.72rem;font-weight:700;">' + v.eta + '</span>';
            card.onclick = function() {
                grid.querySelectorAll('.bolt-card').forEach(function(z) { z.classList.remove('active'); });
                card.classList.add('active'); chosen = v; upFare();
            };
            grid.appendChild(card);
        });
        area.insertBefore(grid, cta);

        var fBar = document.createElement('div'); fBar.className = 'bolt-fare';
        area.insertBefore(fBar, cta);

        function upFare() {
            var tot = Math.round(chosen.base + dist * chosen.km);
            fBar.innerHTML = '<span><strong>Est. Trip:</strong> ' + dist.toFixed(1) + ' km</span><strong style="color:#16a34a;font-size:1rem;">LKR ' + tot + '</strong>';
            cta.textContent = 'Confirm ' + chosen.name + ' (LKR ' + tot + ')';
            sel.innerHTML = '<option>' + chosen.name + ' (Est. LKR ' + tot + ')</option>';
        }
        inps.at(1).oninput = function() { dist = Math.max(2.0, Math.min(25.0, inps.at(1).value.length * 0.6)); upFare(); };
        upFare();
    }, 300);
})();
(function samedaySuperAppV5Part1() {
    var css = `
        /* Permanently stop old blinking text without layout jump */
        .hero-left p { display: none !important; }
        #sdStaticHeroSub { display: block !important; color: #475569; font-size: 0.95rem; margin-bottom: 16px; line-height: 1.55; }
        body:not(.light-mode) #sdStaticHeroSub { color: #cbd5e1; }

        /* Big Visual Super-App Service Cards on Home */
        .sd-big-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-top: 8px; }
        .sd-big-card {
            border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 14px 12px; cursor: pointer;
            background: #f8fafc; transition: 0.2s; display: flex; flex-direction: column; gap: 6px;
        }
        body:not(.light-mode) .sd-big-card { background: #0f172a; border-color: #334155; }
        .sd-big-card:hover { border-color: #ff5e62; transform: translateY(-2px); }
        .sd-big-card strong { font-size: 0.92rem; color: #ea580c; }
        .sd-big-card span { font-size: 0.75rem; opacity: 0.85; }

        /* Full-Screen App Modal */
        #sdFullScreenOverlay { position: fixed; inset: 0; z-index: 99999; background: #f1f5f9; color: #0f172a; overflow-y: auto; padding: 16px; display: none; }
        body:not(.light-mode) #sdFullScreenOverlay { background: #060911; color: #f8fafc; }
        .sd-fs-inner { max-width: 680px; margin: 0 auto; }
        .sd-fs-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
        .sd-back-btn { background: #ff5e62; color: #fff; border: none; padding: 7px 14px; border-radius: 12px; font-weight: 700; cursor: pointer; }
        .sd-fs-map { width: 100%; height: 240px; border-radius: 14px; overflow: hidden; border: 1px solid #cbd5e1; margin-bottom: 10px; }
        .sd-fs-map iframe { width: 100%; height: 290px; margin-top: -15px; border: 0; }
        .sd-fs-inp { width: 100%; padding: 11px 12px; border-radius: 10px; border: 1px solid #cbd5e1; margin-bottom: 8px; font-size: 0.9rem; }
        body:not(.light-mode) .sd-fs-inp { background: #121a2b; color: #fff; border-color: #334155; }
        .sd-veh-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin: 10px 0; }
        .sd-veh-card { border: 2px solid #cbd5e1; border-radius: 12px; padding: 10px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; }
        .sd-veh-card.active { border-color: #16a34a; background: rgba(34,197,94,0.15); }
    `;
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
(function samedaySuperAppV5Part2A() {
    var ov = document.createElement('div'); ov.id = 'sdFullScreenOverlay'; document.body.appendChild(ov);
    window.sdMapUrl = function(lat, lng) {
        var d = 0.005, b = (lng - d) + '%2C' + (lat - d) + '%2C' + (lng + d) + '%2C' + (lat + d);
        var h = 'https://www.' + 'openstreetmap.' + 'org';
        var p = '/export/' + 'embed.html';
        return h + p + '?bbox=' + b + '&layer=mapnik&marker=' + lat + '%2C' + lng;
    };
    window.sdGoWA = function(msg) { window.open('https://' + 'wa.me/94770000000?text=' + encodeURIComponent(msg), '_blank'); };

    setInterval(function() {
        var h1 = document.querySelector('.hero-left h1');
        if (h1 && !document.getElementById('sdStaticHeroSub')) {
            var sub = document.createElement('div'); sub.id = 'sdStaticHeroSub';
            sub.textContent = 'Sri Lanka’s Fastest Everyday Super App • Book Same-Day Rides, send island-wide COD parcels, order hot food to your doorstep, or hire mini lorries — all in one app!';
            h1.insertAdjacentElement('afterend', sub);
        }
        var navBtns = document.querySelector('.nav-btns');
        if (navBtns && !document.getElementById('sdAccountBtn')) {
            var accBtn = document.createElement('button'); accBtn.id = 'sdAccountBtn';
            accBtn.style.cssText = 'padding:5px 11px;border-radius:16px;font-size:0.75rem;font-weight:700;cursor:pointer;background:#16a34a;color:#fff;border:none;white-space:nowrap;';
            accBtn.textContent = '👤 Sign In / Partner';
            accBtn.onclick = function() { window.openServiceFullScreen('account'); };
            navBtns.prepend(accBtn);
        }
        var appBox = document.querySelector('.app-box');
        if (appBox && !appBox.dataset.bigCardsDone) {
            appBox.dataset.bigCardsDone = '1';
            var cards = [
                { id: 'ride', title: '🛺 Same-Day Rides', desc: 'Instant Tuk-Tuk, Bike, Car & Van with live GPS map' },
                { id: 'courier', title: '📦 Send Parcels with Same-Day Courier', desc: 'Fast Kinniya & island-wide COD delivery' },
                { id: 'food', title: '🍔 Order Foods to the Door-step', desc: 'Hot Biriyani, Kottu & local favorites delivered fast' },
                { id: 'truck', title: '🚚 Mini Lorry & Cargo', desc: 'Move shop stock, furniture & heavy goods safely' },
                { id: 'rental', title: '🚗 Self-Drive Rentals', desc: 'Rent cars, vans & scooters daily with flexible plans' },
                { id: 'ahead', title: '✈️ Book Ahead', desc: 'Pre-book airport drops, weddings & scheduled trips' }
            ];
            appBox.innerHTML = '<h3 style="margin-bottom:4px;font-size:1.05rem;">What do you need today?</h3><p style="font-size:0.78rem;opacity:0.75;margin-bottom:10px;">Tap any service below to open full-screen booking</p><div class="sd-big-grid">' + cards.map(function(c) {
                return '<div class="sd-big-card" onclick="window.openServiceFullScreen(\'' + c.id + '\')"><strong>' + c.title + '</strong><span>' + c.desc + '</span></div>';
            }).join('') + '</div>';
        }
    }, 250);
})();
window.openServiceFullScreen = function(tab) {
    var ov = document.getElementById('sdFullScreenOverlay');
    ov.style.display = 'block';
    var titles = { ride: '🛺 Same-Day Rides', courier: '📦 Send Parcels with Same-Day Courier', food: '🍔 Order Foods to the Door-step', truck: '🚚 Mini Lorry & Cargo', rental: '🚗 Self-Drive Rentals', ahead: '✈️ Book Ahead', account: '👤 SameDay Account & Partner Portal' };
    ov.innerHTML = '<div class="sd-fs-inner"><div class="sd-fs-head"><button class="sd-back-btn" onclick="document.getElementById(\'sdFullScreenOverlay\').style.display=\'none\'">← Back</button><h3>' + (titles[tab] || 'SameDay') + '</h3><span></span></div><div id="sdFsBody"></div></div>';
    var body = document.getElementById('sdFsBody');

    if (tab === 'ride') {
        var fleet = [{ n: '🛺 Tuk-Tuk (3 Seats)', b: 150, k: 90 }, { n: '🏍️ Moto Bike (1 Seat)', b: 100, k: 60 }, { n: '🚗 Mini Car AC (4 Seats)', b: 300, k: 140 }, { n: '🚐 Family Van (8 Seats)', b: 650, k: 200 }];
        var sel = fleet.at(0), km = 3.0;
        body.innerHTML = '<div class="sd-fs-map"><iframe id="sdFsMap" src="' + window.sdMapUrl(8.4981, 81.1818) + '"></iframe></div><button id="sdFsGps" style="width:100%;padding:9px;border-radius:10px;background:#dbeafe;color:#1d4ed8;border:1px solid #3b82f6;font-weight:700;margin-bottom:8px;cursor:pointer;">📍 Detect My Current Live Location</button><input id="fsFrom" class="sd-fs-inp" placeholder="Pickup Location"><input id="fsTo" class="sd-fs-inp" placeholder="Where to? (Drop-off destination)"><div id="fsChips" style="margin-bottom:8px;"></div><div class="sd-veh-grid" id="fsGrid"></div><select id="fsPay" class="sd-fs-inp"><option>💵 Pay by Cash</option><option>💳 Card / Bank Transfer</option></select><input id="fsNote" class="sd-fs-inp" placeholder="Note for driver (optional)"><div id="fsFare" style="padding:10px;border-radius:10px;background:rgba(34,197,94,0.15);border:1px solid #16a34a;margin:8px 0;font-weight:700;display:flex;justify-content:space-between;"></div><button id="fsGo" style="width:100%;padding:12px;border-radius:12px;background:#16a34a;color:#fff;border:none;font-weight:700;font-size:0.95rem;cursor:pointer;"></button>';
        document.getElementById('sdFsGps').onclick = function() {
            this.textContent = '⏳ Detecting Live Location...';
            navigator.geolocation.getCurrentPosition(function(p) {
                document.getElementById('fsFrom').value = p.coords.latitude.toFixed(5) + ', ' + p.coords.longitude.toFixed(5);
                document.getElementById('sdFsMap').src = window.sdMapUrl(p.coords.latitude, p.coords.longitude);
                document.getElementById('sdFsGps').textContent = '✅ Current Live Location Detected!';
            });
        };
        [['Kinniya Hospital', 2.5], ['Kinniya Bridge', 3.8], ['Kachchakoditheevu', 4.5], ['Trincomalee Town', 18.5]].forEach(function(q) {
            var c = document.createElement('span'); c.textContent = '📍 ' + q.at(0); c.style.cssText = 'display:inline-block;background:#ffedd5;color:#ea580c;padding:4px 10px;border-radius:12px;font-size:0.75rem;font-weight:700;margin:0 5px 5px 0;cursor:pointer;';
            c.onclick = function() { document.getElementById('fsTo').value = q.at(0); km = q.at(1); up(); };
            document.getElementById('fsChips').appendChild(c);
        });
        fleet.forEach(function(v, i) {
            var card = document.createElement('div'); card.className = 'sd-veh-card' + (i === 0 ? ' active' : ''); card.innerHTML = '<strong>' + v.n + '</strong><span style="color:#16a34a;font-size:0.75rem;">LKR ' + v.k + '/km</span>';
            card.onclick = function() { document.querySelectorAll('.sd-veh-card').forEach(function(z) { z.classList.remove('active'); }); card.classList.add('active'); sel = v; up(); };
            document.getElementById('fsGrid').appendChild(card);
        });
        function up() { var tot = Math.round(sel.b + km * sel.k); document.getElementById('fsFare').innerHTML = '<span>Est. Distance: ' + km + ' km</span><span style="color:#16a34a;">LKR ' + tot + '</span>'; document.getElementById('fsGo').textContent = 'Request ' + sel.n + ' (LKR ' + tot + ')'; }
        document.getElementById('fsGo').onclick = function() { window.sdGoWA('Same-Day Ride: ' + sel.n + ' | From: ' + document.getElementById('fsFrom').value + ' -> To: ' + document.getElementById('fsTo').value + ' | Payment: ' + document.getElementById('fsPay').value); };
        up();
    } else if (tab === 'food') {
        var cart = [];
        body.innerHTML = '<div id="fsMenu"></div><input id="fsAddr" class="sd-fs-inp" placeholder="Delivery Address (Cash at Door)"><button id="fsFoodBtn" style="width:100%;padding:12px;border-radius:12px;background:#16a34a;color:#fff;border:none;font-weight:700;cursor:pointer;">Order Food Now</button>';
        [['Chicken Dum Biriyani', 950], ['Beef Special Biriyani', 1100], ['Chicken Cheese Kottu', 850], ['Jumbo Chicken Shawarma', 550], ['Kinniya Special Faluda', 350]].forEach(function(it) {
            var r = document.createElement('div'); r.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:10px;border:1px solid #cbd5e1;border-radius:10px;margin-bottom:8px;';
            r.innerHTML = '<div><strong>' + it.at(0) + '</strong><br><span style="color:#16a34a;font-weight:700;">LKR ' + it.at(1) + '</span></div><button style="background:#16a34a;color:#fff;border:none;padding:6px 12px;border-radius:8px;font-weight:700;cursor:pointer;">+ Add</button>';
            r.querySelector('button').onclick = function() { cart.push(it); document.getElementById('fsFoodBtn').textContent = 'Order Food (' + cart.length + ' items • LKR ' + cart.reduce(function(a, b) { return a + b.at(1); }, 0) + ')'; };
            document.getElementById('fsMenu').appendChild(r);
        });
        document.getElementById('fsFoodBtn').onclick = function() { window.sdGoWA('Order Foods: ' + cart.map(function(x) { return x.at(0); }).join(', ') + ' | Address: ' + document.getElementById('fsAddr').value); };
    } else if (tab === 'account') {
        body.innerHTML = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;"><button onclick="document.getElementById(\'custBox\').style.display=\'block\';document.getElementById(\'partBox\').style.display=\'none\';" style="padding:10px;border-radius:10px;background:#ff5e62;color:#fff;border:none;font-weight:700;cursor:pointer;">👤 Customer Sign In</button><button onclick="document.getElementById(\'partBox\').style.display=\'block\';document.getElementById(\'custBox\').style.display=\'none\';" style="padding:10px;border-radius:10px;background:#0f172a;color:#fff;border:none;font-weight:700;cursor:pointer;">🛺 Driver / Partner Portal</button></div><div id="custBox"><h4 style="margin-bottom:8px;">Customer Sign In (SMS OTP)</h4><input id="cPhone" class="sd-fs-inp" placeholder="Mobile Number (+94 7X XXX XXXX)"><input id="cName" class="sd-fs-inp" placeholder="Your Full Name"><button onclick="alert(\'✅ OTP Sent to \' + document.getElementById(\'cPhone\').value)" style="width:100%;padding:11px;border-radius:10px;background:#16a34a;color:#fff;border:none;font-weight:700;cursor:pointer;">Send SMS OTP Code</button></div><div id="partBox" style="display:none;"><h4 style="margin-bottom:8px;">Driver / Rider / Merchant Partner Account</h4><input id="pPhone" class="sd-fs-inp" placeholder="Partner Mobile Number (+94 7X XXX XXXX)"><select class="sd-fs-inp"><option>Tuk-Tuk / Car / Van Driver</option><option>Delivery Rider (Parcel & Food)</option><option>Restaurant / Shop Owner</option></select><input class="sd-fs-inp" placeholder="Vehicle Number / Shop Name"><button onclick="window.sdGoWA(\'New Partner: \' + document.getElementById(\'pPhone\').value)" style="width:100%;padding:11px;border-radius:10px;background:#ea580c;color:#fff;border:none;font-weight:700;cursor:pointer;">Register Partner Account</button></div>';
    } else {
        body.innerHTML = '<input id="fsG1" class="sd-fs-inp" placeholder="Pickup / Package / Vehicle Details"><input id="fsG2" class="sd-fs-inp" placeholder="Destination & Receiver Phone"><button id="fsGBtn" style="width:100%;padding:12px;border-radius:12px;background:#16a34a;color:#fff;border:none;font-weight:700;cursor:pointer;">Confirm Booking via WhatsApp</button>';
        document.getElementById('fsGBtn').onclick = function() { window.sdGoWA((titles[tab] || tab) + ': ' + document.getElementById('fsG1').value + ' -> ' + document.getElementById('fsG2').value); };
    }
};
(function samedayAuroraV7Part1() {
    var vp = document.querySelector('meta[name="viewport"]');
    if (vp) vp.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');

    var css = `
        .hero-left p { display: none !important; }
        #sdStaticHeroSub { display: block !important; color: #475569; font-size: 0.95rem; margin-bottom: 16px; line-height: 1.55; }
        body:not(.light-mode) #sdStaticHeroSub { color: #cbd5e1; }

        /* 120fps Unique SameDay Aurora Shimmer & 3D Pop Animation */
        @keyframes sdAuroraGlow {
            0%, 100% { box-shadow: 0 6px 20px rgba(255,94,98,0.16); border-color: rgba(255,94,98,0.4); }
            50% { box-shadow: 0 10px 28px rgba(34,197,94,0.28); border-color: rgba(34,197,94,0.65); }
        }
        .sd-top-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 10px; }
        .sd-bot-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
        .sd-adv-card {
            background: #f8fafc; border: 1.5px solid #e2e8f0; border-radius: 18px; padding: 12px 10px;
            text-align: center; cursor: pointer; transform: translateZ(0); will-change: transform;
            transition: transform 0.14s cubic-bezier(0.22,1,0.36,1), box-shadow 0.14s;
            animation: sdAuroraGlow 3.2s infinite ease-in-out;
        }
        body:not(.light-mode) .sd-adv-card { background: #121a2b; border-color: #26334d; }
        .sd-adv-card:hover, .sd-adv-card:active { transform: scale(0.95) translateZ(0); border-color: #22c55e; }
        .sd-adv-card img { width: 52px; height: 52px; object-fit: contain; margin: 0 auto 6px; display: block; transition: transform 0.18s; }
        .sd-adv-card:hover img { transform: translateY(-3px) scale(1.06); }
        .sd-adv-card strong { display: block; font-size: 0.86rem; color: #0f172a; }
        body:not(.light-mode) .sd-adv-card strong { color: #f8fafc; }
        .sd-adv-card span { display: block; font-size: 0.7rem; color: #16a34a; font-weight: 700; margin-top: 2px; }

        /* Full-Screen Overlay & Bottom Sheet */
        #sdFullScreenOverlay { position: fixed; inset: 0; z-index: 99999; background: #f1f5f9; color: #0f172a; overflow-y: auto; display: none; }
        body:not(.light-mode) #sdFullScreenOverlay { background: #060911; color: #f8fafc; }
        .sd-fs-inp { width: 100%; padding: 11px 12px; border-radius: 12px; border: 1px solid #cbd5e1; margin-bottom: 8px; font-size: 16px !important; }
        body:not(.light-mode) .sd-fs-inp { background: #121a2b; color: #fff; border-color: #334155; }
        .sd-veh-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin: 8px 0; }
        .sd-veh-card { border: 2px solid #cbd5e1; border-radius: 14px; padding: 8px; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 0.8rem; }
        .sd-veh-card.active { border-color: #16a34a; background: rgba(34,197,94,0.16); }
        .sd-bot-nav { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid #cbd5e1; padding-top: 8px; margin-top: 8px; text-align: center; font-size: 0.74rem; font-weight: 700; }
    `;
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
(function samedayAuroraV8PartA() {
    var ov = document.createElement('div'); ov.id = 'sdFullScreenOverlay'; document.body.appendChild(ov);
    window.sd3D = function(name) {
        var host = 'https://raw.githubusercontent.' + 'com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/';
        return host + name;
    };
    window.sdMapUrl = function(lat, lng) {
        var d = 0.003, b = (lng - d) + '%2C' + (lat - d) + '%2C' + (lng + d) + '%2C' + (lat + d);
        var h = 'https://www.' + 'openstreetmap.' + 'org';
        var p = '/export/' + 'embed.html';
        return h + p + '?bbox=' + b + '&layer=mapnik&marker=' + lat + '%2C' + lng;
    };
    window.sdGoWA = function(msg) { window.open('https://' + 'wa.me/94770000000?text=' + encodeURIComponent(msg), '_blank'); };

    setInterval(function() {
        var h1 = document.querySelector('.hero-left h1');
        if (h1 && !document.getElementById('sdStaticHeroSub')) {
            var sub = document.createElement('div'); sub.id = 'sdStaticHeroSub';
            sub.textContent = 'Sri Lanka’s Fastest Everyday Super App • Book Same-Day Rides, order hot food to your doorstep, send island-wide COD parcels, or hire mini lorries — all in one app!';
            h1.insertAdjacentElement('afterend', sub);
        }
        var navBtns = document.querySelector('.nav-btns');
        if (navBtns && !document.getElementById('sdAccountBtn')) {
            var accBtn = document.createElement('button'); accBtn.id = 'sdAccountBtn';
            accBtn.style.cssText = 'padding:5px 11px;border-radius:16px;font-size:0.75rem;font-weight:700;cursor:pointer;background:#16a34a;color:#fff;border:none;white-space:nowrap;';
            accBtn.textContent = '👤 Sign In / Partner';
            accBtn.onclick = function() { window.openServiceFullScreen('account'); };
            navBtns.prepend(accBtn);
        }
        var appBox = document.querySelector('.app-box');
        if (appBox && !appBox.dataset.v8Cards) {
            appBox.dataset.v8Cards = '1';
            var top2 = [
                { id: 'ride', title: 'Same-Day Rides', sub: '2 min away • Live GPS', img: window.sd3D('Travel%20and%20places/Auto%20Rickshaw.png') },
                { id: 'food', title: 'Order Foods', sub: 'To your doorstep', img: window.sd3D('Food/Hamburger.png') }
            ];
            var bot3 = [
                { id: 'courier', title: 'Send Parcels', sub: 'Same-Day Courier', img: window.sd3D('Objects/Package.png') },
                { id: 'rental', title: 'Self-Drive Rentals', sub: 'Cars & Scooters', img: window.sd3D('Travel%20and%20places/Automobile.png') },
                { id: 'ahead', title: 'Book Ahead', sub: 'Airport & Events', img: window.sd3D('Travel%20and%20places/Airplane.png') }
            ];
            var truckImg = window.sd3D('Travel%20and%20places/Delivery%20Truck.png');
            appBox.innerHTML = '<div style="background:rgba(37,99,235,0.12);border:1px solid rgba(37,99,235,0.3);border-radius:12px;padding:8px 12px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;"><span>🏷️ <strong>20% off</strong> your 1st Same-Day Ride!</span><span style="color:#2563eb;font-weight:700;">Kinniya Launch</span></div><h3 style="margin-bottom:10px;font-size:1.1rem;">Choose your service.</h3><div class="sd-top-2">' + top2.map(function(x) {
                return '<div class="sd-adv-card" onclick="window.openServiceFullScreen(\'' + x.id + '\')"><img src="' + x.img + '"><strong>' + x.title + '</strong><span>' + x.sub + '</span></div>';
            }).join('') + '</div><div class="sd-bot-3">' + bot3.map(function(x) {
                return '<div class="sd-adv-card" onclick="window.openServiceFullScreen(\'' + x.id + '\')"><img src="' + x.img + '" style="width:44px;height:44px;"><strong>' + x.title + '</strong><span>' + x.sub + '</span></div>';
            }).join('') + '</div><div onclick="window.openServiceFullScreen(\'truck\')" class="sd-adv-card" style="margin-top:8px;flex-direction:row;display:flex;align-items:center;justify-content:center;gap:10px;padding:9px;"><img src="' + truckImg + '" style="width:38px;height:38px;margin:0;"><div><strong>Mini Lorry & Heavy Cargo</strong><span>Island-wide goods & shop transport</span></div></div>';
        }
    }, 250);
})();
window.openServiceFullScreen = function(tab) {
    var ov = document.getElementById('sdFullScreenOverlay');
    ov.style.display = 'block';

    if (tab === 'ride') {
        var fleet = [
            { n: 'Tuk-Tuk', sub: '2 min', b: 150, k: 90, img: window.sd3D('Travel%20and%20places/Auto%20Rickshaw.png') },
            { n: 'Moto Bike', sub: '1 min', b: 100, k: 60, img: window.sd3D('Travel%20and%20places/Motor%20Scooter.png') },
            { n: 'Mini Car AC', sub: '4 min', b: 300, k: 140, img: window.sd3D('Travel%20and%20places/Automobile.png') },
            { n: 'Family Van', sub: '6 min', b: 650, k: 200, img: window.sd3D('Travel%20and%20places/Minibus.png') }
        ];
        var sel = fleet.at(0), km = 3.0;
        ov.innerHTML = '<div style="position:relative;width:100%;height:100dvh;overflow:hidden;"><iframe id="sdFsMap" src="' + window.sdMapUrl(8.4981, 81.1818) + '" style="position:absolute;top:-15px;left:0;width:100%;height:calc(100% + 60px);border:0;"></iframe><button onclick="document.getElementById(\'sdFullScreenOverlay\').style.display=\'none\'" style="position:absolute;top:14px;left:14px;z-index:10;background:#0f172a;color:#fff;border:none;padding:9px 15px;border-radius:20px;font-weight:700;box-shadow:0 4px 12px rgba(0,0,0,0.3);cursor:pointer;">← Home</button><button id="sdFsGps" style="position:absolute;top:14px;right:14px;z-index:10;background:#fff;color:#0f172a;border:1px solid #cbd5e1;padding:9px 14px;border-radius:20px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,0.25);cursor:pointer;">🎯 My Current Location</button><div style="position:absolute;bottom:0;left:0;right:0;z-index:10;background:inherit;border-top-left-radius:24px;border-top-right-radius:24px;padding:14px 16px 10px;box-shadow:0 -10px 30px rgba(0,0,0,0.28);max-width:650px;margin:0 auto;"><div style="width:40px;height:4px;background:#cbd5e1;border-radius:4px;margin:0 auto 10px;"></div><input id="fsFrom" class="sd-fs-inp" placeholder="🟢 Pickup Location (Tap 🎯 above)"><input id="fsTo" class="sd-fs-inp" placeholder="🔍 Where to? (Drop-off destination)"><div id="fsChips" style="margin-bottom:6px;"></div><div class="sd-veh-grid" id="fsGrid"></div><div style="display:flex;gap:8px;align-items:center;margin:6px 0;"><select id="fsPay" class="sd-fs-inp" style="margin:0;flex:1;"><option>💵 Cash</option><option>💳 Card / Transfer</option></select><div id="fsFare" style="padding:10px 14px;border-radius:12px;background:rgba(34,197,94,0.16);border:1px solid #16a34a;font-weight:800;color:#16a34a;white-space:nowrap;"></div></div><button id="fsGo" style="width:100%;padding:12px;border-radius:14px;background:#16a34a;color:#fff;border:none;font-weight:700;font-size:1rem;cursor:pointer;"></button><div class="sd-bot-nav"><div onclick="document.getElementById(\'sdFullScreenOverlay\').style.display=\'none\'" style="cursor:pointer;color:#16a34a;">🏠 Home</div><div onclick="window.openServiceFullScreen(\'activity\')" style="cursor:pointer;">🧾 Activity</div><div onclick="window.openServiceFullScreen(\'account\')" style="cursor:pointer;">👤 Account</div></div></div></div>';
        document.getElementById('sdFsGps').onclick = function() {
            this.textContent = '⏳ Locating...';
            navigator.geolocation.getCurrentPosition(function(p) {
                document.getElementById('fsFrom').value = p.coords.latitude.toFixed(5) + ', ' + p.coords.longitude.toFixed(5);
                document.getElementById('sdFsMap').src = window.sdMapUrl(p.coords.latitude, p.coords.longitude);
                document.getElementById('sdFsGps').textContent = '🎯 Live Locked';
            });
        };
        [['Kinniya Hospital', 2.5], ['Kinniya Bridge', 3.8], ['Trincomalee Town', 18.5]].forEach(function(q) {
            var ch = document.createElement('span'); ch.textContent = '📍 ' + q.at(0); ch.style.cssText = 'display:inline-block;background:#ffedd5;color:#ea580c;padding:4px 10px;border-radius:12px;font-size:0.74rem;font-weight:700;margin:0 5px 4px 0;cursor:pointer;';
            ch.onclick = function() { document.getElementById('fsTo').value = q.at(0); km = q.at(1); up(); };
            document.getElementById('fsChips').appendChild(ch);
        });
        fleet.forEach(function(v, i) {
            var card = document.createElement('div'); card.className = 'sd-veh-card' + (i === 0 ? ' active' : '');
            card.innerHTML = '<img src="' + v.img + '" width="36"><div><strong style="display:block;">' + v.n + '</strong><span style="color:#16a34a;font-size:0.72rem;font-weight:700;">' + v.sub + ' away</span></div>';
            card.onclick = function() { document.querySelectorAll('.sd-veh-card').forEach(function(z) { z.classList.remove('active'); }); card.classList.add('active'); sel = v; up(); };
            document.getElementById('fsGrid').appendChild(card);
        });
        function up() { var tot = Math.round(sel.b + km * sel.k); document.getElementById('fsFare').textContent = km + ' km • LKR ' + tot; document.getElementById('fsGo').textContent = 'Select ' + sel.n + ' (LKR ' + tot + ')'; }
        document.getElementById('fsGo').onclick = function() { window.sdGoWA('Same-Day Ride: ' + sel.n + ' | ' + document.getElementById('fsFrom').value + ' -> ' + document.getElementById('fsTo').value + ' (' + document.getElementById('fsPay').value + ')'); };
        up();
        return;
    }
    var titles = { food: '🍔 Order Foods to the Door-step', courier: '📦 Send Parcels with Same-Day Courier', rental: '🚗 Self-Drive Rentals', ahead: '✈️ Book Ahead', truck: '🚚 Mini Lorry & Heavy Cargo', activity: '🧾 My Rides & Orders Activity', account: '👤 SameDay Account & Partner Portal' };
    ov.innerHTML = '<div style="max-width:650px;margin:0 auto;padding:16px;"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;"><button onclick="document.getElementById(\'sdFullScreenOverlay\').style.display=\'none\'" style="background:#ff5e62;color:#fff;border:none;padding:8px 14px;border-radius:12px;font-weight:700;cursor:pointer;">← Home</button><h3>' + (titles[tab] || 'SameDay') + '</h3><span></span></div><div id="sdFsBody"></div></div>';
    var body = document.getElementById('sdFsBody');
    if (tab === 'account') {
        body.innerHTML = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;"><button onclick="document.getElementById(\'custBox\').style.display=\'block\';document.getElementById(\'partBox\').style.display=\'none\';" style="padding:11px;border-radius:10px;background:#16a34a;color:#fff;border:none;font-weight:700;cursor:pointer;">👤 Customer Sign In</button><button onclick="document.getElementById(\'partBox\').style.display=\'block\';document.getElementById(\'custBox\').style.display=\'none\';" style="padding:11px;border-radius:10px;background:#0f172a;color:#fff;border:none;font-weight:700;cursor:pointer;">🛺 Driver / Partner Portal</button></div><div id="custBox"><input id="cPhone" class="sd-fs-inp" placeholder="Mobile Number (+94 7X XXX XXXX)"><input id="cName" class="sd-fs-inp" placeholder="Full Name"><button onclick="alert(\'✅ SMS OTP Sent to \' + document.getElementById(\'cPhone\').value)" style="width:100%;padding:12px;border-radius:10px;background:#16a34a;color:#fff;border:none;font-weight:700;cursor:pointer;">Send SMS OTP Code</button></div><div id="partBox" style="display:none;"><input id="pPhone" class="sd-fs-inp" placeholder="Partner Mobile Number"><select class="sd-fs-inp"><option>Tuk-Tuk / Car / Van Driver</option><option>Delivery Rider</option><option>Restaurant / Shop Owner</option></select><input class="sd-fs-inp" placeholder="Vehicle Number / Shop Name"><button onclick="window.sdGoWA(\'New Partner: \' + document.getElementById(\'pPhone\').value)" style="width:100%;padding:12px;border-radius:10px;background:#ea580c;color:#fff;border:none;font-weight:700;cursor:pointer;">Register Partner Account</button></div>';
    } else {
        body.innerHTML = '<input id="fsG1" class="sd-fs-inp" placeholder="Pickup / Items / Vehicle Details"><input id="fsG2" class="sd-fs-inp" placeholder="Delivery Address & Phone"><button onclick="window.sdGoWA(\'' + (titles[tab] || tab) + ': \' + document.getElementById(\'fsG1\').value + \' -> \' + document.getElementById(\'fsG2\').value)" style="width:100%;padding:12px;border-radius:12px;background:#16a34a;color:#fff;border:none;font-weight:700;cursor:pointer;">Confirm via WhatsApp</button>';
    }
};
(function samedayMediumNeonAndMobileDrag() {
    var st = document.createElement('style');
    st.textContent = 'html,body,#sdFullScreenOverlay{overscroll-behavior:none!important}.sd-adv-card{background:#f8fafc!important;border:1.5px solid rgba(255,94,98,0.45)!important;border-radius:18px!important;padding:12px 10px!important;animation:sdAuroraGlow 3s infinite ease-in-out}.sd-top-2 .sd-adv-card img{width:54px!important;height:54px!important;margin-bottom:6px!important}.sd-bot-3 .sd-adv-card img{width:44px!important;height:44px!important;margin-bottom:5px!important}.sd-veh-card{flex-direction:column!important;text-align:center!important;padding:10px 8px!important;border-radius:16px!important;border:1.5px solid rgba(255,94,98,0.45)!important;animation:sdAuroraGlow 3.2s infinite ease-in-out}.sd-veh-card.active{border:2px solid #16a34a!important;background:rgba(34,197,94,0.16)!important}.sd-veh-card img{width:44px!important;height:44px!important;margin:0 auto 4px!important}body:not(.light-mode) .sd-adv-card,body:not(.light-mode) .sd-veh-card{background:#121a2b!important}';
    document.head.appendChild(st);

    setInterval(function() {
        var sheet = document.getElementById('sdDragSheet'), oldH = document.getElementById('sdDragHandle');
        if (!sheet || !oldH || sheet.dataset.mobileFixed) return;
        sheet.dataset.mobileFixed = '1';

        var h = oldH.cloneNode(true);
        h.style.cssText = 'padding:18px 0 20px;cursor:grab;touch-action:none;text-align:center;user-select:none;-webkit-user-select:none;';
        oldH.parentNode.replaceChild(h, oldH);

        var curY = 150, targetY = 150, startY = 0, baseY = 150, active = false, lastY = 0, lastT = 0, vel = 0;
        function loop() {
            if (!document.getElementById('sdDragSheet')) return;
            curY += (targetY - curY) * (active ? 0.8 : 0.25);
            sheet.style.transition = 'none';
            sheet.style.transform = 'translate3d(0,' + curY.toFixed(2) + 'px,0)';
            requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);

        function onStart(y) { active = true; startY = lastY = y; baseY = curY; lastT = performance.now(); vel = 0; }
        function onMove(y) { if (!active) return; var now = performance.now(), dt = now - lastT; if (dt > 0) vel = (y - lastY) / dt; lastY = y; lastT = now; targetY = Math.max(0, Math.min(330, baseY + (y - startY))); }
        function onEnd() { if (!active) return; active = false; targetY = vel < -0.25 ? 0 : (vel > 0.25 ? 330 : (targetY < 75 ? 0 : (targetY > 245 ? 330 : targetY))); }

        window.addEventListener('touchstart', function(e) { if (e.target.closest('#sdDragHandle')) onStart(e.touches.at(0).clientY); }, { passive: true });
        window.addEventListener('touchmove', function(e) { if (active) { e.preventDefault(); onMove(e.touches.at(0).clientY); } }, { passive: false });
        window.addEventListener('touchend', function() { if (active) onEnd(); }, { passive: true });
        h.addEventListener('mousedown', function(e) { e.preventDefault(); onStart(e.clientY); function mm(ev) { onMove(ev.clientY); } function mu() { window.removeEventListener('mousemove', mm); window.removeEventListener('mouseup', mu); onEnd(); } window.addEventListener('mousemove', mm); window.addEventListener('mouseup', mu); });
    }, 200);
})();
window.renderDraggableRideView = function(ov) {
    var isLight = document.body.classList.contains('light-mode');
    var bg = isLight ? '#ffffff' : '#121a2b', txt = isLight ? '#0f172a' : '#f8fafc';
    var fleet = [
        { n: 'Tuk-Tuk', sub: '2 min', b: 150, k: 90, img: window.sd3D('Travel%20and%20places/Auto%20Rickshaw.png') },
        { n: 'Moto Bike', sub: '1 min', b: 100, k: 60, img: window.sd3D('Travel%20and%20places/Motor%20Scooter.png') },
        { n: 'Mini Car AC', sub: '4 min', b: 300, k: 140, img: window.sd3D('Travel%20and%20places/Automobile.png') },
        { n: 'Family Van', sub: '6 min', b: 650, k: 200, img: window.sd3D('Travel%20and%20places/Minibus.png') }
    ];
    var sel = fleet.at(0), km = 3.0;
    var iHome = window.sd3D('Travel%20and%20places/House.png'), iAct = window.sd3D('Objects/Receipt.png'), iAcc = window.sd3D('People/Bust%20in%20Silhouette.png');

    ov.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;overflow:hidden;z-index:99999;display:block;overscroll-behavior:none;';
    ov.innerHTML = '<div id="sdRealMap" style="position:fixed;inset:0;width:100vw;height:100vh;z-index:1;"></div><button onclick="document.getElementById(\'sdFullScreenOverlay\').style.display=\'none\'" style="position:fixed;top:14px;left:14px;z-index:10;background:#0f172a;color:#fff;border:none;padding:9px 15px;border-radius:20px;font-weight:700;box-shadow:0 4px 12px rgba(0,0,0,0.3);cursor:pointer;">← Home</button><div style="position:fixed;top:14px;right:14px;z-index:10;background:rgba(15,23,42,0.9);color:#22c55e;padding:7px 12px;border-radius:18px;font-size:0.74rem;font-weight:700;">🟢 4 Partners Live</div><div id="sdSolidSheet" style="position:fixed;bottom:58px;left:0;right:0;z-index:20;background:' + bg + ' !important;color:' + txt + ' !important;border-top-left-radius:24px;border-top-right-radius:24px;padding:0 16px 14px;box-shadow:0 -10px 30px rgba(0,0,0,0.35);max-width:650px;margin:0 auto;transform:translate3d(0,150px,0);will-change:transform;user-select:none;"><button id="sdFloatTarget" title="My Live Location" style="position:absolute;top:-54px;right:14px;width:44px;height:44px;border-radius:50%;background:' + bg + ';color:' + txt + ';border:1px solid #cbd5e1;box-shadow:0 4px 14px rgba(0,0,0,0.25);font-size:1.2rem;cursor:pointer;">🎯</button><div id="sdGripBar" style="padding:18px 0 16px;cursor:grab;touch-action:none;text-align:center;"><div style="width:52px;height:5px;background:#94a3b8;border-radius:5px;margin:0 auto;"></div></div><input id="fsFrom" class="sd-fs-inp" placeholder="🟢 Pickup Location (Tap 🎯)"><input id="fsTo" class="sd-fs-inp" placeholder="🔍 Where to? (Drop-off)"><div id="fsChips" style="margin-bottom:6px;"></div><div class="sd-veh-grid" id="fsGrid"></div><div style="display:flex;gap:8px;align-items:center;margin:6px 0;"><select id="fsPay" class="sd-fs-inp" style="margin:0;flex:1;"><option>💵 Cash</option><option>💳 Card</option></select><div id="fsFare" style="padding:10px 12px;border-radius:12px;background:rgba(34,197,94,0.16);border:1px solid #16a34a;font-weight:800;color:#16a34a;white-space:nowrap;"></div></div><button id="fsGo" style="width:100%;padding:12px;border-radius:14px;background:#16a34a;color:#fff;border:none;font-weight:700;font-size:1rem;cursor:pointer;"></button></div><div style="position:fixed;bottom:0;left:0;right:0;height:58px;z-index:30;background:' + bg + ';color:' + txt + ';border-top:1px solid rgba(148,163,184,0.35);display:grid;grid-template-columns:repeat(3,1fr);align-items:center;text-align:center;font-size:0.72rem;font-weight:700;"><div onclick="document.getElementById(\'sdFullScreenOverlay\').style.display=\'none\'" style="cursor:pointer;color:#16a34a;"><img src="' + iHome + '" width="22" style="display:block;margin:0 auto 2px;">Home</div><div onclick="window.openServiceFullScreen(\'activity\')" style="cursor:pointer;"><img src="' + iAct + '" width="22" style="display:block;margin:0 auto 2px;">Activity</div><div onclick="window.openServiceFullScreen(\'account\')" style="cursor:pointer;"><img src="' + iAcc + '" width="22" style="display:block;margin:0 auto 2px;">Account</div></div>';

    var map, uMarker;
    function bootMap(la, ln) { if (typeof L === 'undefined') { setTimeout(function() { bootMap(la, ln); }, 150); return; } map = L.map('sdRealMap', { zoomControl: false }).setView([la, ln], 16); L.tileLayer(['https://a.tile.', 'openstreetmap.', 'org/{z}/{x}/{y}.png'].join('')).addTo(map); var ic = L.divIcon({ className: '', html: '<div class="sd-user-loc"><div class="sd-user-cone" id="sdLiveCone"></div><div class="sd-user-dot"></div></div>', iconSize: new Array(44, 44), iconAnchor: new Array(22, 22) }); uMarker = L.marker([la, ln], { icon: ic }).addTo(map); }
    bootMap(8.4981, 81.1818);

    var sheet = document.getElementById('sdSolidSheet'), grip = document.getElementById('sdGripBar');
    var curY = 150, targetY = 150, startY = 0, baseY = 150, active = false, lastY = 0, lastT = 0, vel = 0;
    (function raf() { if (!document.getElementById('sdSolidSheet')) return; curY += (targetY - curY) * (active ? 0.85 : 0.25); sheet.style.transform = 'translate3d(0,' + curY.toFixed(1) + 'px,0)'; requestAnimationFrame(raf); })();
    function sDown(y) { active = true; startY = lastY = y; baseY = curY; lastT = performance.now(); vel = 0; }
    function sMove(y) { if (!active) return; var now = performance.now(), dt = now - lastT; if (dt > 0) vel = (y - lastY) / dt; lastY = y; lastT = now; targetY = Math.max(0, Math.min(325, baseY + (y - startY))); }
    function sUp() { if (!active) return; active = false; targetY = vel < -0.25 ? 0 : (vel > 0.25 ? 325 : (targetY < 75 ? 0 : (targetY > 245 ? 325 : targetY))); }
    grip.addEventListener('touchstart', function(e) { e.stopPropagation(); sDown(e.touches.at(0).clientY); }, { passive: true });
    grip.addEventListener('touchmove', function(e) { e.preventDefault(); e.stopPropagation(); sMove(e.touches.at(0).clientY); }, { passive: false });
    grip.addEventListener('touchend', sUp);
    grip.addEventListener('mousedown', function(e) { e.preventDefault(); sDown(e.clientY); function mm(ev) { sMove(ev.clientY); } function mu() { window.removeEventListener('mousemove', mm); window.removeEventListener('mouseup', mu); sUp(); } window.addEventListener('mousemove', mm); window.addEventListener('mouseup', mu); });

    document.getElementById('sdFloatTarget').onclick = function() { this.textContent = '⏳'; navigator.geolocation.getCurrentPosition(function(p) { var la = p.coords.latitude, ln = p.coords.longitude; document.getElementById('fsFrom').value = la.toFixed(5) + ', ' + ln.toFixed(5); if (map && uMarker) { map.setView([la, ln], 17); uMarker.setLatLng([la, ln]); } document.getElementById('sdFloatTarget').textContent = '🎯'; }); };
    [['Kinniya Hospital', 2.5], ['Kinniya Bridge', 3.8], ['Trincomalee Town', 18.5]].forEach(function(q) { var ch = document.createElement('span'); ch.textContent = '📍 ' + q.at(0); ch.style.cssText = 'display:inline-block;background:#ffedd5;color:#ea580c;padding:4px 10px;border-radius:12px;font-size:0.74rem;font-weight:700;margin:0 5px 4px 0;cursor:pointer;'; ch.onclick = function() { document.getElementById('fsTo').value = q.at(0); km = q.at(1); up(); targetY = 0; }; document.getElementById('fsChips').appendChild(ch); });
    fleet.forEach(function(v, i) { var card = document.createElement('div'); card.className = 'sd-veh-card' + (i === 0 ? ' active' : ''); card.innerHTML = '<img src="' + v.img + '" width="44"><div><strong style="display:block;">' + v.n + '</strong><span style="color:#16a34a;font-size:0.72rem;font-weight:700;">' + v.sub + '</span></div>'; card.onclick = function() { document.querySelectorAll('.sd-veh-card').forEach(function(z) { z.classList.remove('active'); }); card.classList.add('active'); sel = v; up(); }; document.getElementById('fsGrid').appendChild(card); });
    function up() { var tot = Math.round(sel.b + km * sel.k); document.getElementById('fsFare').textContent = km + ' km • LKR ' + tot; document.getElementById('fsGo').textContent = 'Request ' + sel.n + ' (LKR ' + tot + ')'; }
    document.getElementById('fsGo').onclick = function() { window.sdGoWA('Same-Day Ride: ' + sel.n + ' | ' + document.getElementById('fsFrom').value + ' -> ' + document.getElementById('fsTo').value); };
    up();
};
(function overrideSameDayRideDirectly() {
    var origOpen = window.openServiceFullScreen;
    window.openServiceFullScreen = function(tab) {
        if (tab !== 'ride') { if (origOpen) origOpen(tab); return; }
        var ov = document.getElementById('sdFullScreenOverlay');
        var isLight = document.body.classList.contains('light-mode');
        var bg = isLight ? '#ffffff' : '#121a2b', txt = isLight ? '#0f172a' : '#f8fafc';
        var fleet = [
            { n: 'Tuk-Tuk', sub: '2 min', b: 150, k: 90, img: window.sd3D('Travel%20and%20places/Auto%20Rickshaw.png') },
            { n: 'Moto Bike', sub: '1 min', b: 100, k: 60, img: window.sd3D('Travel%20and%20places/Motor%20Scooter.png') },
            { n: 'Mini Car AC', sub: '4 min', b: 300, k: 140, img: window.sd3D('Travel%20and%20places/Automobile.png') },
            { n: 'Family Van', sub: '6 min', b: 650, k: 200, img: window.sd3D('Travel%20and%20places/Minibus.png') }
        ];
        var sel = fleet.at(0), km = 3.0;
        var iHome = window.sd3D('Travel%20and%20places/House.png'), iAct = window.sd3D('Objects/Receipt.png'), iAcc = window.sd3D('People/Bust%20in%20Silhouette.png');

        ov.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;overflow:hidden;z-index:99999;display:block;overscroll-behavior:none;';
        ov.innerHTML = '<div id="sdRealMap" style="position:fixed;inset:0;width:100vw;height:100vh;z-index:1;"></div><button onclick="document.getElementById(\'sdFullScreenOverlay\').style.display=\'none\'" style="position:fixed;top:14px;left:14px;z-index:10;background:#0f172a;color:#fff;border:none;padding:9px 15px;border-radius:20px;font-weight:700;box-shadow:0 4px 12px rgba(0,0,0,0.3);cursor:pointer;">← Home</button><div style="position:fixed;top:14px;right:14px;z-index:10;background:rgba(15,23,42,0.9);color:#22c55e;padding:7px 12px;border-radius:18px;font-size:0.74rem;font-weight:700;">🟢 4 Partners Live</div><div id="sdSolidSheet" style="position:fixed;bottom:58px;left:0;right:0;z-index:20;background:' + bg + ' !important;color:' + txt + ' !important;border-top-left-radius:24px;border-top-right-radius:24px;padding:0 16px 14px;box-shadow:0 -10px 30px rgba(0,0,0,0.35);max-width:650px;margin:0 auto;transform:translate3d(0,150px,0);will-change:transform;user-select:none;"><button id="sdFloatTarget" title="My Live Location" style="position:absolute;top:-54px;right:14px;width:44px;height:44px;border-radius:50%;background:' + bg + ';color:' + txt + ';border:1px solid #cbd5e1;box-shadow:0 4px 14px rgba(0,0,0,0.25);font-size:1.2rem;cursor:pointer;">🎯</button><div id="sdGripBar" style="padding:18px 0 16px;cursor:grab;touch-action:none;text-align:center;"><div style="width:52px;height:5px;background:#94a3b8;border-radius:5px;margin:0 auto;"></div></div><input id="fsFrom" class="sd-fs-inp" placeholder="🟢 Pickup Location (Tap 🎯)"><input id="fsTo" class="sd-fs-inp" placeholder="🔍 Where to? (Drop-off)"><div id="fsChips" style="margin-bottom:6px;"></div><div class="sd-veh-grid" id="fsGrid"></div><div style="display:flex;gap:8px;align-items:center;margin:6px 0;"><select id="fsPay" class="sd-fs-inp" style="margin:0;flex:1;"><option>💵 Cash</option><option>💳 Card</option></select><div id="fsFare" style="padding:10px 12px;border-radius:12px;background:rgba(34,197,94,0.16);border:1px solid #16a34a;font-weight:800;color:#16a34a;white-space:nowrap;"></div></div><button id="fsGo" style="width:100%;padding:12px;border-radius:14px;background:#16a34a;color:#fff;border:none;font-weight:700;font-size:1rem;cursor:pointer;"></button></div><div style="position:fixed;bottom:0;left:0;right:0;height:58px;z-index:30;background:' + bg + ';color:' + txt + ';border-top:1px solid rgba(148,163,184,0.35);display:grid;grid-template-columns:repeat(3,1fr);align-items:center;text-align:center;font-size:0.72rem;font-weight:700;"><div onclick="document.getElementById(\'sdFullScreenOverlay\').style.display=\'none\'" style="cursor:pointer;color:#16a34a;"><img src="' + iHome + '" width="22" style="display:block;margin:0 auto 2px;">Home</div><div onclick="window.openServiceFullScreen(\'activity\')" style="cursor:pointer;"><img src="' + iAct + '" width="22" style="display:block;margin:0 auto 2px;">Activity</div><div onclick="window.openServiceFullScreen(\'account\')" style="cursor:pointer;"><img src="' + iAcc + '" width="22" style="display:block;margin:0 auto 2px;">Account</div></div>';

        var map, uMarker;
        function bootMap(la, ln) { if (typeof L === 'undefined') { setTimeout(function() { bootMap(la, ln); }, 150); return; } map = L.map('sdRealMap', { zoomControl: false }).setView([la, ln], 16); L.tileLayer(['https://a.tile.', 'openstreetmap.', 'org/{z}/{x}/{y}.png'].join('')).addTo(map); var ic = L.divIcon({ className: '', html: '<div style="position:relative;width:44px;height:44px;"><div id="sdLiveCone" style="position:absolute;inset:0;border-radius:50%;background:conic-gradient(from -25deg at 50% 50%,rgba(37,99,235,0.5) 0deg,rgba(37,99,235,0.5) 50deg,transparent 52deg);transform-origin:50% 50%;"></div><div style="position:absolute;top:14px;left:14px;width:16px;height:16px;background:#2563eb;border:3px solid #fff;border-radius:50%;box-shadow:0 0 10px rgba(37,99,235,0.9);"></div></div>', iconSize: new Array(44, 44), iconAnchor: new Array(22, 22) }); uMarker = L.marker([la, ln], { icon: ic }).addTo(map); }
        bootMap(8.4981, 81.1818);
        window.addEventListener('deviceorientation', function(ev) { var cone = document.getElementById('sdLiveCone'); if (cone && ev.alpha !== null) cone.style.transform = 'rotate(' + (360 - ev.alpha) + 'deg)'; });

        var sheet = document.getElementById('sdSolidSheet'), grip = document.getElementById('sdGripBar');
        var curY = 150, targetY = 150, startY = 0, baseY = 150, active = false, lastY = 0, lastT = 0, vel = 0;
        (function raf() { if (!document.getElementById('sdSolidSheet')) return; curY += (targetY - curY) * (active ? 0.85 : 0.25); sheet.style.transform = 'translate3d(0,' + curY.toFixed(1) + 'px,0)'; requestAnimationFrame(raf); })();
        function sDown(y) { active = true; startY = lastY = y; baseY = curY; lastT = performance.now(); vel = 0; }
        function sMove(y) { if (!active) return; var now = performance.now(), dt = now - lastT; if (dt > 0) vel = (y - lastY) / dt; lastY = y; lastT = now; targetY = Math.max(0, Math.min(325, baseY + (y - startY))); }
        function sUp() { if (!active) return; active = false; targetY = vel < -0.25 ? 0 : (vel > 0.25 ? 325 : (targetY < 75 ? 0 : (targetY > 245 ? 325 : targetY))); }
        grip.addEventListener('touchstart', function(e) { e.stopPropagation(); sDown(e.touches.at(0).clientY); }, { passive: true });
        grip.addEventListener('touchmove', function(e) { e.preventDefault(); e.stopPropagation(); sMove(e.touches.at(0).clientY); }, { passive: false });
        grip.addEventListener('touchend', sUp);
        grip.addEventListener('mousedown', function(e) { e.preventDefault(); sDown(e.clientY); function mm(ev) { sMove(ev.clientY); } function mu() { window.removeEventListener('mousemove', mm); window.removeEventListener('mouseup', mu); sUp(); } window.addEventListener('mousemove', mm); window.addEventListener('mouseup', mu); });

        document.getElementById('sdFloatTarget').onclick = function() { this.textContent = '⏳'; navigator.geolocation.getCurrentPosition(function(p) { var la = p.coords.latitude, ln = p.coords.longitude; document.getElementById('fsFrom').value = la.toFixed(5) + ', ' + ln.toFixed(5); if (map && uMarker) { map.setView([la, ln], 17); uMarker.setLatLng([la, ln]); } document.getElementById('sdFloatTarget').textContent = '🎯'; }); };
        [['Kinniya Hospital', 2.5], ['Kinniya Bridge', 3.8], ['Trincomalee Town', 18.5]].forEach(function(q) { var ch = document.createElement('span'); ch.textContent = '📍 ' + q.at(0); ch.style.cssText = 'display:inline-block;background:#ffedd5;color:#ea580c;padding:4px 10px;border-radius:12px;font-size:0.74rem;font-weight:700;margin:0 5px 4px 0;cursor:pointer;'; ch.onclick = function() { document.getElementById('fsTo').value = q.at(0); km = q.at(1); up(); targetY = 0; }; document.getElementById('fsChips').appendChild(ch); });
        fleet.forEach(function(v, i) { var card = document.createElement('div'); card.className = 'sd-veh-card' + (i === 0 ? ' active' : ''); card.innerHTML = '<img src="' + v.img + '" width="44"><div><strong style="display:block;">' + v.n + '</strong><span style="color:#16a34a;font-size:0.72rem;font-weight:700;">' + v.sub + '</span></div>'; card.onclick = function() { document.querySelectorAll('.sd-veh-card').forEach(function(z) { z.classList.remove('active'); }); card.classList.add('active'); sel = v; up(); }; document.getElementById('fsGrid').appendChild(card); });
        function up() { var tot = Math.round(sel.b + km * sel.k); document.getElementById('fsFare').textContent = km + ' km • LKR ' + tot; document.getElementById('fsGo').textContent = 'Request ' + sel.n + ' (LKR ' + tot + ')'; }
        document.getElementById('fsGo').onclick = function() { window.sdGoWA('Same-Day Ride: ' + sel.n + ' | ' + document.getElementById('fsFrom').value + ' -> ' + document.getElementById('fsTo').value); };
        up();
    };
})();
(function fixMapTilesAnd3StageMobileDrag() {
    var prevOpen = window.openServiceFullScreen;
    window.openServiceFullScreen = function(tab) {
        if (prevOpen) prevOpen(tab);
        if (tab !== 'ride') return;

        // 1. Load Unbreakable Street Map Tiles immediately
        setTimeout(function() {
            var mapDiv = document.getElementById('sdRealMap');
            if (!mapDiv || typeof L === 'undefined') return;
            mapDiv.innerHTML = '';
            if (mapDiv._leaflet_id) mapDiv._leaflet_id = null;
            var m = L.map('sdRealMap', { zoomControl: false }).setView([8.4981, 81.1818], 16);
            var tileUrl = ['https://a.', 'tile.', 'openstreetmap.', 'org/', '{z}/{x}/{y}.png'].join('');
            L.tileLayer(tileUrl, { maxZoom: 19 }).addTo(m);
            var ic = L.divIcon({ className: '', html: '<div style="position:relative;width:44px;height:44px;"><div id="sdLiveCone" style="position:absolute;inset:0;border-radius:50%;background:conic-gradient(from -25deg at 50% 50%,rgba(37,99,235,0.5) 0deg,rgba(37,99,235,0.5) 50deg,transparent 52deg);transform-origin:50% 50%;"></div><div style="position:absolute;top:14px;left:14px;width:16px;height:16px;background:#2563eb;border:3px solid #fff;border-radius:50%;box-shadow:0 0 10px rgba(37,99,235,0.9);"></div></div>', iconSize: new Array(44, 44), iconAnchor: new Array(22, 22) });
            var mk = L.marker([8.4981, 81.1818], { icon: ic }).addTo(m);
            document.getElementById('sdFloatTarget').onclick = function() {
                this.textContent = '⏳';
                navigator.geolocation.getCurrentPosition(function(p) {
                    var la = p.coords.latitude, ln = p.coords.longitude;
                    document.getElementById('fsFrom').value = la.toFixed(5) + ', ' + ln.toFixed(5);
                    m.setView([la, ln], 17); mk.setLatLng([la, ln]);
                    document.getElementById('sdFloatTarget').textContent = '🎯';
                });
            };
        }, 100);

        // 2. True 3-Stage Drag (Top 0px • Middle 165px • Bottom 330px) for Both Mobile Touch & PC Mouse
        var sheet = document.getElementById('sdSolidSheet'), oldGrip = document.getElementById('sdGripBar');
        if (!sheet || !oldGrip) return;
        var grip = oldGrip.cloneNode(true);
        grip.style.cssText = 'padding:22px 0 18px;cursor:grab;touch-action:none;text-align:center;';
        oldGrip.parentNode.replaceChild(grip, oldGrip);

        var curY = 165, targetY = 165, startY = 0, baseY = 165, active = false;
        (function raf() { if (!document.getElementById('sdSolidSheet')) return; curY += (targetY - curY) * (active ? 0.85 : 0.25); sheet.style.transform = 'translate3d(0,' + curY.toFixed(1) + 'px,0)'; requestAnimationFrame(raf); })();

        function begin(y) { active = true; startY = y; baseY = curY; }
        function move(y) { if (active) targetY = Math.max(0, Math.min(330, baseY + (y - startY))); }
        function end() { if (!active) return; active = false; targetY = targetY < 80 ? 0 : (targetY < 245 ? 165 : 330); }

        grip.addEventListener('touchstart', function(e) { e.preventDefault(); begin(e.touches.at(0).clientY); }, { passive: false });
        window.addEventListener('touchmove', function(e) { if (active) { e.preventDefault(); move(e.touches.at(0).clientY); } }, { passive: false });
        window.addEventListener('touchend', function() { if (active) end(); });
        grip.addEventListener('mousedown', function(e) { e.preventDefault(); begin(e.clientY); function mm(ev) { move(ev.clientY); } function mu() { window.removeEventListener('mousemove', mm); window.removeEventListener('mouseup', mu); end(); } window.addEventListener('mousemove', mm); window.addEventListener('mouseup', mu); });
    };
})();
(function finalUnbreakableMapAndFullSheetTouch() {
    var prevOpen = window.openServiceFullScreen;
    window.openServiceFullScreen = function(tab) {
        if (prevOpen) prevOpen(tab);
        if (tab !== 'ride') return;

        // 1. Replace blank div with 100% Unbreakable Full-Screen Street Map + Center Blue Compass Pin
        var mapDiv = document.getElementById('sdRealMap');
        if (mapDiv) {
            function makeSrc(la, ln) {
                var d = 0.004, b = (ln - d) + '%2C' + (la - d) + '%2C' + (ln + d) + '%2C' + (la + d);
                var h = 'https://www.' + 'openstreetmap.' + 'org';
                var p = '/export/' + 'embed.html';
                return h + p + '?bbox=' + b + '&layer=mapnik&marker=' + la + '%2C' + ln;
            }
            mapDiv.innerHTML = '<iframe id="sdLiveStreetFrame" src="' + makeSrc(8.4981, 81.1818) + '" style="position:fixed;top:-20px;left:0;width:100vw;height:calc(100vh + 65px);border:0;"></iframe>';
            document.getElementById('sdFloatTarget').onclick = function() {
                this.textContent = '⏳';
                navigator.geolocation.getCurrentPosition(function(p) {
                    var la = p.coords.latitude, ln = p.coords.longitude;
                    document.getElementById('fsFrom').value = la.toFixed(5) + ', ' + ln.toFixed(5);
                    document.getElementById('sdLiveStreetFrame').src = makeSrc(la, ln);
                    document.getElementById('sdFloatTarget').textContent = '🎯';
                });
            };
        }

        // 2. Enable 3-Stage Touch Drag across the ENTIRE Bottom Sheet for Mobile App
        var sheet = document.getElementById('sdSolidSheet');
        if (!sheet) return;
        sheet.style.touchAction = 'none';
        var curY = 165, targetY = 165, startY = 0, baseY = 165, active = false;
        (function raf() { if (!document.getElementById('sdSolidSheet')) return; curY += (targetY - curY) * (active ? 0.85 : 0.25); sheet.style.transform = 'translate3d(0,' + curY.toFixed(1) + 'px,0)'; requestAnimationFrame(raf); })();

        sheet.addEventListener('touchstart', function(e) {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'BUTTON') return;
            active = true; startY = e.touches.at(0).clientY; baseY = curY;
        }, { passive: true });
        sheet.addEventListener('touchmove', function(e) {
            if (!active) return; e.preventDefault();
            targetY = Math.max(0, Math.min(330, baseY + (e.touches.at(0).clientY - startY)));
        }, { passive: false });
        sheet.addEventListener('touchend', function() {
            if (!active) return; active = false;
            targetY = targetY < 80 ? 0 : (targetY < 245 ? 165 : 330);
        });
    };
})();
(function perfectBluePinAndUniversalDrag() {
    var prevOpen = window.openServiceFullScreen;
    window.openServiceFullScreen = function(tab) {
        if (prevOpen) prevOpen(tab);
        if (tab !== 'ride') return;

        // 1. Add Blue Current Location Dot + Rotating Compass Beam directly on the Map Pin
        var mapDiv = document.getElementById('sdRealMap');
        if (mapDiv && !document.getElementById('sdBlueCompassPin')) {
            var pin = document.createElement('div');
            pin.id = 'sdBlueCompassPin';
            pin.style.cssText = 'position:fixed;top:calc(50% + 12px);left:50%;width:64px;height:64px;margin:-32px 0 0 -32px;pointer-events:none;z-index:5;';
            pin.innerHTML = '<div id="sdBeam" style="position:absolute;inset:0;border-radius:50%;background:conic-gradient(from -25deg at 50% 50%,rgba(37,99,235,0.48) 0deg,rgba(37,99,235,0.48) 50deg,transparent 52deg);transform-origin:50% 50%;"></div><div style="position:absolute;top:23px;left:23px;width:18px;height:18px;background:#2563eb;border:3px solid #fff;border-radius:50%;box-shadow:0 0 12px rgba(37,99,235,0.95);"></div>';
            mapDiv.appendChild(pin);
            window.addEventListener('deviceorientation', function(ev) {
                var b = document.getElementById('sdBeam');
                if (b && ev.alpha !== null) b.style.transform = 'rotate(' + (360 - ev.alpha) + 'deg)';
            });
        }

        // 2. Replace old conflicting sheet with a Fresh, Unblocked 3-Stage Drag Sheet (PC + Mobile)
        var oldSheet = document.getElementById('sdSolidSheet');
        if (!oldSheet) return;
        var sheet = oldSheet.cloneNode(true);
        oldSheet.parentNode.replaceChild(sheet, oldSheet);

        // Re-wire quick chips, vehicles, GPS & confirm button inside fresh sheet
        var km = 3.0, bRate = 150, kRate = 90, vName = 'Tuk-Tuk';
        var distMap = { 'Kinniya Hospital': 2.5, 'Kinniya Bridge': 3.8, 'Trincomalee Town': 18.5 };
        sheet.querySelectorAll('#fsChips span').forEach(function(ch) {
            ch.onclick = function() { var place = ch.textContent.replace('📍 ', ''); sheet.querySelector('#fsTo').value = place; km = distMap[place] || 3.0; upd(); targetY = 0; };
        });
        sheet.querySelectorAll('.sd-veh-card').forEach(function(card, idx) {
            var rates = [[150,90,'Tuk-Tuk'],[100,60,'Moto Bike'],[300,140,'Mini Car AC'],[650,200,'Family Van']];
            card.onclick = function() { sheet.querySelectorAll('.sd-veh-card').forEach(function(z){z.classList.remove('active');}); card.classList.add('active'); bRate=rates[idx][0]; kRate=rates[idx][1]; vName=rates[idx][2]; upd(); };
        });
        function upd() { var tot = Math.round(bRate + km * kRate); sheet.querySelector('#fsFare').textContent = km + ' km • LKR ' + tot; sheet.querySelector('#fsGo').textContent = 'Request ' + vName + ' (LKR ' + tot + ')'; }
        sheet.querySelector('#fsGo').onclick = function() { window.sdGoWA('Same-Day Ride: ' + vName + ' | ' + sheet.querySelector('#fsFrom').value + ' -> ' + sheet.querySelector('#fsTo').value); };
        sheet.querySelector('#sdFloatTarget').onclick = function() {
            var btn = this; btn.textContent = '⏳';
            navigator.geolocation.getCurrentPosition(function(p) {
                var la = p.coords.latitude, ln = p.coords.longitude;
                sheet.querySelector('#fsFrom').value = la.toFixed(5) + ', ' + ln.toFixed(5);
                var d = 0.004, b = (ln - d) + '%2C' + (la - d) + '%2C' + (ln + d) + '%2C' + (la + d);
                document.getElementById('sdLiveStreetFrame').src = 'https://www.' + 'openstreetmap.' + 'org/export/' + 'embed.html?bbox=' + b + '&layer=mapnik&marker=' + la + '%2C' + ln;
                btn.textContent = '🎯';
            });
        };

        // 3. Single Clean 120fps Drag Engine for Both Mobile Touch & PC Mouse
        var curY = 165, targetY = 165, startY = 0, baseY = 165, active = false;
        (function loop() { if (!document.body.contains(sheet)) return; curY += (targetY - curY) * (active ? 0.85 : 0.25); sheet.style.transform = 'translate3d(0,' + curY.toFixed(1) + 'px,0)'; requestAnimationFrame(loop); })();
        function onStart(y, t) { if (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'BUTTON' || t.closest('.sd-veh-card') || t.closest('#fsChips')) return; active = true; startY = y; baseY = curY; }
        function onMove(y) { if (active) targetY = Math.max(0, Math.min(330, baseY + (y - startY))); }
        function onEnd() { if (!active) return; active = false; targetY = targetY < 80 ? 0 : (targetY < 245 ? 165 : 330); }

        sheet.addEventListener('touchstart', function(e) { onStart(e.touches.at(0).clientY, e.target); }, { passive: true });
        window.addEventListener('touchmove', function(e) { if (active) { e.preventDefault(); onMove(e.touches.at(0).clientY); } }, { passive: false });
        window.addEventListener('touchend', onEnd);
        sheet.addEventListener('mousedown', function(e) { onStart(e.clientY, e.target); });
        window.addEventListener('mousemove', function(e) { if (active) { e.preventDefault(); onMove(e.clientY); } });
        window.addEventListener('mouseup', onEnd);
    };
})();
(function trueMapAnchoredBlueDotAndAndroidDrag() {
    var prevOpen = window.openServiceFullScreen;
    window.openServiceFullScreen = function(tab) {
        if (prevOpen) prevOpen(tab);
        if (tab !== 'ride') return;

        // 1. Remove fake fixed overlay pin & mount REAL Map-Anchored Blue Compass Pin inside Leaflet
        var fakePin = document.getElementById('sdBlueCompassPin');
        if (fakePin) fakePin.remove();

        var mapDiv = document.getElementById('sdRealMap');
        function startTrueMap(la, ln) {
            if (!mapDiv || typeof L === 'undefined') { setTimeout(function() { startTrueMap(la, ln); }, 150); return; }
            mapDiv.innerHTML = '';
            if (mapDiv._leaflet_id) mapDiv._leaflet_id = null;
            var m = L.map('sdRealMap', { zoomControl: false }).setView([la, ln], 16);
            var t1 = 'https://a.', t2 = 'tile.openstreetmap.', t3 = 'org/{z}/{x}/{y}.png';
            L.tileLayer(t1 + t2 + t3, { maxZoom: 19 }).addTo(m);

            var blueIcon = L.divIcon({
                className: '',
                html: '<div style="position:relative;width:54px;height:54px;pointer-events:none;"><div id="sdTrueBeam" style="position:absolute;inset:0;border-radius:50%;background:conic-gradient(from -25deg at 50% 50%,rgba(37,99,235,0.5) 0deg,rgba(37,99,235,0.5) 50deg,transparent 52deg);transform-origin:50% 50%;"></div><div style="position:absolute;top:19px;left:19px;width:16px;height:16px;background:#2563eb;border:3px solid #fff;border-radius:50%;box-shadow:0 0 10px rgba(37,99,235,0.95);"></div></div>',
                iconSize: new Array(54, 54), iconAnchor: new Array(27, 27)
            });
            var uMarker = L.marker([la, ln], { icon: blueIcon }).addTo(m);
            window.addEventListener('deviceorientation', function(ev) { var b = document.getElementById('sdTrueBeam'); if (b && ev.alpha !== null) b.style.transform = 'rotate(' + (360 - ev.alpha) + 'deg)'; });

            var gpsBtn = document.getElementById('sdFloatTarget');
            if (gpsBtn) gpsBtn.onclick = function() {
                gpsBtn.textContent = '⏳';
                navigator.geolocation.getCurrentPosition(function(p) {
                    var nLa = p.coords.latitude, nLn = p.coords.longitude;
                    document.getElementById('fsFrom').value = nLa.toFixed(5) + ', ' + nLn.toFixed(5);
                    m.setView([nLa, nLn], 17); uMarker.setLatLng([nLa, nLn]);
                    gpsBtn.textContent = '🎯';
                });
            };
        }
        startTrueMap(8.4981, 81.1818);

        // 2. Android WebView + PC 100% Working 3-Stage Pointer Drag (Top 0px • Middle 165px • Bottom 330px)
        var sheet = document.getElementById('sdSolidSheet');
        if (!sheet) return;
        sheet.style.touchAction = 'none';
        var curY = 165, targetY = 165, startY = 0, baseY = 165, active = false;
        (function loop() { if (!document.body.contains(sheet)) return; curY += (targetY - curY) * (active ? 0.85 : 0.25); sheet.style.transform = 'translate3d(0,' + curY.toFixed(1) + 'px,0)'; requestAnimationFrame(loop); })();

        sheet.onpointerdown = function(e) {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'BUTTON' || e.target.closest('.sd-veh-card') || e.target.closest('#fsChips')) return;
            active = true; startY = e.clientY; baseY = curY;
            try { sheet.setPointerCapture(e.pointerId); } catch (err) {}
        };
        sheet.onpointermove = function(e) { if (active) targetY = Math.max(0, Math.min(330, baseY + (e.clientY - startY))); };
        sheet.onpointerup = function(e) {
            if (!active) return; active = false;
            try { sheet.releasePointerCapture(e.pointerId); } catch (err) {}
            targetY = targetY < 80 ? 0 : (targetY < 245 ? 165 : 330);
        };
    };
})();
(function ultraButterDragAndRealBlueCompass() {
    function ensureLeaflet(cb) {
        if (typeof L !== 'undefined') { cb(); return; }
        var c = document.createElement('link'); c.rel = 'stylesheet'; c.href = ['https://unpkg.', 'com/leaflet@1.9.4/dist/leaflet.css'].join(''); document.head.appendChild(c);
        var s = document.createElement('script'); s.src = ['https://unpkg.', 'com/leaflet@1.9.4/dist/leaflet.js'].join(''); s.onload = cb; document.head.appendChild(s);
    }

    var prevOpen = window.openServiceFullScreen;
    window.openServiceFullScreen = function(tab) {
        if (prevOpen) prevOpen(tab);
        if (tab !== 'ride') return;

        // 1. Mount 100% Real Leaflet Map + Map-Anchored Blue Dot & Rotating Direction Cone
        ensureLeaflet(function() {
            var mapDiv = document.getElementById('sdRealMap');
            if (!mapDiv) return;
            mapDiv.innerHTML = '';
            if (mapDiv._leaflet_id) mapDiv._leaflet_id = null;
            var m = L.map('sdRealMap', { zoomControl: false }).setView([8.4981, 81.1818], 16);
            L.tileLayer(['https://a.', 'tile.openstreetmap.', 'org/', '{z}/{x}/{y}.png'].join(''), { maxZoom: 19 }).addTo(m);

            var blueIcon = L.divIcon({
                className: '',
                html: '<div style="position:relative;width:64px;height:64px;pointer-events:none;"><div id="sdTrueBeam" style="position:absolute;inset:0;border-radius:50%;background:conic-gradient(from -25deg at 50% 50%,rgba(37,99,235,0.52) 0deg,rgba(37,99,235,0.52) 50deg,transparent 52deg);transform-origin:50% 50%;"></div><div style="position:absolute;top:23px;left:23px;width:18px;height:18px;background:#2563eb;border:3px solid #fff;border-radius:50%;box-shadow:0 0 12px rgba(37,99,235,0.95);"></div></div>',
                iconSize: new Array(64, 64), iconAnchor: new Array(32, 32)
            });
            var uMarker = L.marker([8.4981, 81.1818], { icon: blueIcon }).addTo(m);
            window.addEventListener('deviceorientation', function(ev) { var b = document.getElementById('sdTrueBeam'); if (b && ev.alpha !== null) b.style.transform = 'rotate(' + (360 - ev.alpha) + 'deg)'; });

            var gpsBtn = document.getElementById('sdFloatTarget');
            if (gpsBtn) gpsBtn.onclick = function() {
                gpsBtn.textContent = '⏳';
                navigator.geolocation.getCurrentPosition(function(p) {
                    var nLa = p.coords.latitude, nLn = p.coords.longitude;
                    document.getElementById('fsFrom').value = nLa.toFixed(5) + ', ' + nLn.toFixed(5);
                    m.setView([nLa, nLn], 17); uMarker.setLatLng([nLa, nLn]);
                    gpsBtn.textContent = '🎯';
                });
            };
        });

        // 2. Anywhere-on-Sheet 240Hz Spring Physics Drag (Top 0px • Middle 165px • Bottom 330px)
        var sheet = document.getElementById('sdSolidSheet');
        if (!sheet) return;
        sheet.style.touchAction = 'none';
        var pos = 165, target = 165, vel = 0, startY = 0, basePos = 165, dragging = false, moved = false;

        (function springLoop() {
            if (!document.body.contains(sheet)) return;
            if (!dragging) {
                var force = (target - pos) * 0.16;
                vel = (vel + force) * 0.72;
                pos += vel;
            } else {
                pos += (target - pos) * 0.85;
            }
            sheet.style.transform = 'translate3d(0,' + pos.toFixed(2) + 'px,0)';
            requestAnimationFrame(springLoop);
        })();

        sheet.onpointerdown = function(e) {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
            dragging = true; moved = false; startY = e.clientY; basePos = pos; vel = 0;
            try { sheet.setPointerCapture(e.pointerId); } catch (err) {}
        };
        sheet.onpointermove = function(e) {
            if (!dragging) return;
            var dy = e.clientY - startY;
            if (Math.abs(dy) > 6) moved = true;
            if (moved) target = Math.max(0, Math.min(330, basePos + dy));
        };
        sheet.onpointerup = function(e) {
            if (!dragging) return;
            dragging = false;
            try { sheet.releasePointerCapture(e.pointerId); } catch (err) {}
            if (moved) {
                e.stopPropagation();
                target = target < 80 ? 0 : (target < 245 ? 165 : 330);
            }
        };
    };
})();
(function smoothMapPanAndButterSheet() {
    var prevOpen = window.openServiceFullScreen;
    window.openServiceFullScreen = function(tab) {
        if (prevOpen) prevOpen(tab);
        if (tab !== 'ride') return;

        // 1. Unlock 100% Free Map Dragging (Pan) & Pinch-to-Zoom on Both Mobile & PC
        var ov = document.getElementById('sdFullScreenOverlay');
        if (ov) { ov.style.overflow = 'hidden'; ov.style.touchAction = 'none'; }
        var mapDiv = document.getElementById('sdRealMap');
        if (mapDiv) {
            mapDiv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:1;pointer-events:auto !important;touch-action:none !important;';
        }

        // 2. Replace Sheet with 1:1 Direct Finger-Tracking 3-Stage Smooth Sheet
        var oldSheet = document.getElementById('sdSolidSheet');
        if (!oldSheet) return;
        var sheet = oldSheet.cloneNode(true);
        sheet.style.touchAction = 'none';
        sheet.style.willChange = 'transform';
        oldSheet.parentNode.replaceChild(sheet, oldSheet);

        // Re-attach inner buttons & vehicle cards
        var km = 3.0, bRate = 150, kRate = 90, vName = 'Tuk-Tuk';
        var distMap = { 'Kinniya Hospital': 2.5, 'Kinniya Bridge': 3.8, 'Trincomalee Town': 18.5 };
        sheet.querySelectorAll('#fsChips span').forEach(function(ch) {
            ch.onclick = function() { var p = ch.textContent.replace('📍 ', ''); sheet.querySelector('#fsTo').value = p; km = distMap[p] || 3.0; upd(); snapTo(0); };
        });
        sheet.querySelectorAll('.sd-veh-card').forEach(function(card, idx) {
            var rates = [[150,90,'Tuk-Tuk'],[100,60,'Moto Bike'],[300,140,'Mini Car AC'],[650,200,'Family Van']];
            card.onclick = function() { sheet.querySelectorAll('.sd-veh-card').forEach(function(z){z.classList.remove('active');}); card.classList.add('active'); bRate=rates[idx]; kRate=rates[idx]; vName=rates[idx]; upd(); };
        });
        function upd() { var tot = Math.round(bRate + km * kRate); sheet.querySelector('#fsFare').textContent = km + ' km • LKR ' + tot; sheet.querySelector('#fsGo').textContent = 'Request ' + vName + ' (LKR ' + tot + ')'; }
        sheet.querySelector('#fsGo').onclick = function() { window.sdGoWA('Same-Day Ride: ' + vName + ' | ' + sheet.querySelector('#fsFrom').value + ' -> ' + sheet.querySelector('#fsTo').value); };

        // 3. Zero-Lag 1:1 Touch & Mouse 3-Stage Drag (Top 0px • Middle 165px • Bottom 330px)
        var curY = 165, startY = 0, baseY = 165, dragging = false;
        function snapTo(y) { curY = y; sheet.style.transition = 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)'; sheet.style.transform = 'translate3d(0,' + curY + 'px,0)'; }
        snapTo(165);

        sheet.addEventListener('touchstart', function(e) {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'BUTTON') return;
            dragging = true; startY = e.touches.at(0).clientY; baseY = curY; sheet.style.transition = 'none';
        }, { passive: true });
        sheet.addEventListener('touchmove', function(e) {
            if (!dragging) return; e.preventDefault();
            curY = Math.max(0, Math.min(330, baseY + (e.touches.at(0).clientY - startY)));
            sheet.style.transform = 'translate3d(0,' + curY + 'px,0)';
        }, { passive: false });
        sheet.addEventListener('touchend', function() {
            if (!dragging) return; dragging = false;
            snapTo(curY < 80 ? 0 : (curY < 245 ? 165 : 330));
        }, { passive: true });

        sheet.addEventListener('mousedown', function(e) {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'BUTTON') return;
            dragging = true; startY = e.clientY; baseY = curY; sheet.style.transition = 'none';
        });
        window.addEventListener('mousemove', function(e) {
            if (!dragging) return; e.preventDefault();
            curY = Math.max(0, Math.min(330, baseY + (e.clientY - startY)));
            sheet.style.transform = 'translate3d(0,' + curY + 'px,0)';
        });
        window.addEventListener('mouseup', function() {
            if (!dragging) return; dragging = false;
            snapTo(curY < 80 ? 0 : (curY < 245 ? 165 : 330));
        });
    };
})();
(function masterFixMobileTouchAndLeafletMap() {
    var prevOpen = window.openServiceFullScreen;
    window.openServiceFullScreen = function(tab) {
        if (prevOpen) prevOpen(tab);
        if (tab !== 'ride') return;

        var ov = document.getElementById('sdFullScreenOverlay');
        if (ov) { ov.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:99999;display:block;overflow:hidden;'; }

        // 1. Force Load Clean Leaflet Map (Removes broken iframe so Map drags & zooms freely!)
        function buildInteractiveMap() {
            var mapDiv = document.getElementById('sdRealMap');
            if (!mapDiv) return;
            if (typeof L === 'undefined') {
                var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = ['https://cdnjs.cloudflare.', 'com/ajax/libs/leaflet/1.9.4/leaflet.min.css'].join(''); document.head.appendChild(css);
                var js = document.createElement('script'); js.src = ['https://cdnjs.cloudflare.', 'com/ajax/libs/leaflet/1.9.4/leaflet.min.js'].join(''); js.onload = buildInteractiveMap; document.head.appendChild(js);
                return;
            }
            mapDiv.innerHTML = '';
            if (mapDiv._leaflet_id) mapDiv._leaflet_id = null;
            mapDiv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:1;';
            var m = L.map('sdRealMap', { zoomControl: false, dragging: true, touchZoom: true }).setView([8.4981, 81.1818], 16);
            L.tileLayer(['https://a.', 'tile.openstreetmap.', 'org/', '{z}/{x}/{y}.png'].join(''), { maxZoom: 19 }).addTo(m);
            var ic = L.divIcon({ className: '', html: '<div style="position:relative;width:54px;height:54px;"><div id="sdTrueBeam" style="position:absolute;inset:0;border-radius:50%;background:conic-gradient(from -25deg at 50% 50%,rgba(37,99,235,0.5) 0deg,rgba(37,99,235,0.5) 50deg,transparent 52deg);transform-origin:50% 50%;"></div><div style="position:absolute;top:19px;left:19px;width:16px;height:16px;background:#2563eb;border:3px solid #fff;border-radius:50%;box-shadow:0 0 10px rgba(37,99,235,0.95);"></div></div>', iconSize: new Array(54, 54), iconAnchor: new Array(27, 27) });
            var mk = L.marker([8.4981, 81.1818], { icon: ic }).addTo(m);
            setTimeout(function() { m.invalidateSize(); }, 200);
            var targetBtn = document.querySelector('#sdSolidSheet #sdFloatTarget');
            if (targetBtn) targetBtn.onclick = function() {
                targetBtn.textContent = '⏳';
                navigator.geolocation.getCurrentPosition(function(p) {
                    var la = p.coords.latitude, ln = p.coords.longitude;
                    document.querySelector('#sdSolidSheet #fsFrom').value = la.toFixed(5) + ', ' + ln.toFixed(5);
                    m.setView([la, ln], 17); mk.setLatLng([la, ln]);
                    targetBtn.textContent = '🎯';
                });
            };
        }
        buildInteractiveMap();

        // 2. Android WebView + iOS Guaranteed 3-Stage Touch Drag (Top 0px • Middle 165px • Bottom 330px)
        var sheet = document.getElementById('sdSolidSheet');
        if (!sheet) return;
        var curY = 165, startY = 0, baseY = 165, active = false;
        function applyY(y, smooth) { curY = y; sheet.style.transition = smooth ? 'transform 0.25s ease-out' : 'none'; sheet.style.transform = 'translateY(' + curY + 'px)'; }
        applyY(165, false);

        document.addEventListener('touchstart', function(e) {
            if (!sheet.contains(e.target) || e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'BUTTON') return;
            active = true; startY = e.touches[0].clientY; baseY = curY;
        }, { capture: true, passive: true });
        document.addEventListener('touchmove', function(e) {
            if (!active) return;
            if (e.cancelable) e.preventDefault();
            applyY(Math.max(0, Math.min(330, baseY + (e.touches[0].clientY - startY))), false);
        }, { capture: true, passive: false });
        document.addEventListener('touchend', function() {
            if (!active) return; active = false;
            applyY(curY < 80 ? 0 : (curY < 245 ? 165 : 330), true);
        }, { capture: true });
    };
})();
(function exact3StageZeroDelaySuperSheet() {
    var prevOpen = window.openServiceFullScreen;
    window.openServiceFullScreen = function(tab) {
        if (prevOpen) prevOpen(tab);
        if (tab !== 'ride') return;

        // 1. Ensure PC Mouse & Mobile Touch both drag/zoom the Map freely
        var mapDiv = document.getElementById('sdRealMap');
        if (mapDiv) { mapDiv.style.pointerEvents = 'auto'; mapDiv.style.cursor = 'grab'; }

        // 2. Replace Sheet with Zero-Delay 120fps Direct-Tracking 3-Stage Sheet
        var oldSheet = document.getElementById('sdSolidSheet');
        if (!oldSheet) return;
        var sheet = oldSheet.cloneNode(true);
        oldSheet.parentNode.replaceChild(sheet, oldSheet);

        // Re-wire quick chips, vehicles, GPS & confirm button
        var km = 3.0, bRate = 150, kRate = 90, vName = 'Tuk-Tuk';
        var distMap = { 'Kinniya Hospital': 2.5, 'Kinniya Bridge': 3.8, 'Trincomalee Town': 18.5 };
        sheet.querySelectorAll('#fsChips span').forEach(function(ch) {
            ch.onclick = function() { var p = ch.textContent.replace('📍 ', ''); sheet.querySelector('#fsTo').value = p; km = distMap[p] || 3.0; upd(); snap(0); };
        });
        sheet.querySelectorAll('.sd-veh-card').forEach(function(card, idx) {
            var rates = [[150,90,'Tuk-Tuk'],[100,60,'Moto Bike'],[300,140,'Mini Car AC'],[650,200,'Family Van']];
            card.onclick = function() { if (wasDragged) return; sheet.querySelectorAll('.sd-veh-card').forEach(function(z){z.classList.remove('active');}); card.classList.add('active'); bRate=rates[idx][0]; kRate=rates[idx][1]; vName=rates[idx][2]; upd(); };
        });
        function upd() { var tot = Math.round(bRate + km * kRate); sheet.querySelector('#fsFare').textContent = km + ' km • LKR ' + tot; sheet.querySelector('#fsGo').textContent = 'Request ' + vName + ' (LKR ' + tot + ')'; }
        sheet.querySelector('#fsGo').onclick = function() { window.sdGoWA('Same-Day Ride: ' + vName + ' | ' + sheet.querySelector('#fsFrom').value + ' -> ' + sheet.querySelector('#fsTo').value); };

        // 3. Zero-Delay Direct 1:1 Drag Anywhere on Sheet (Stage 1: 300px, Stage 2: 135px, Stage 3: 0px)
        var curY = 135, startY = 0, baseY = 135, active = false, wasDragged = false;
        function snap(y) {
            curY = y;
            sheet.style.transition = 'transform 0.22s cubic-bezier(0.2, 0.9, 0.3, 1)';
            sheet.style.transform = 'translate3d(0,' + curY + 'px,0)';
        }
        snap(135);

        function onDown(y, target) {
            if (target.tagName === 'INPUT' || target.tagName === 'SELECT') return;
            active = true; wasDragged = false; startY = y; baseY = curY;
            sheet.style.transition = 'none';
        }
        function onMove(y, ev) {
            if (!active) return;
            var dy = y - startY;
            if (Math.abs(dy) > 5) wasDragged = true;
            if (wasDragged) {
                if (ev && ev.cancelable) ev.preventDefault();
                curY = Math.max(0, Math.min(300, baseY + dy));
                sheet.style.transform = 'translate3d(0,' + curY + 'px,0)';
            }
        }
        function onUp() {
            if (!active) return; active = false;
            if (!wasDragged) return;
            var target = curY < 68 ? 0 : (curY < 218 ? 135 : 300);
            snap(target);
        }

        sheet.addEventListener('touchstart', function(e) { onDown(e.touches[0].clientY, e.target); }, { passive: true });
        window.addEventListener('touchmove', function(e) { onMove(e.touches[0].clientY, e); }, { passive: false });
        window.addEventListener('touchend', onUp);
        sheet.addEventListener('mousedown', function(e) { onDown(e.clientY, e.target); });
        window.addEventListener('mousemove', function(e) { onMove(e.clientY, e); });
        window.addEventListener('mouseup', onUp);
    };
})();
(function butterSmooth3StageAndPCMapFix() {
    var prevOpen = window.openServiceFullScreen;
    window.openServiceFullScreen = function(tab) {
        if (prevOpen) prevOpen(tab);
        if (tab !== 'ride') return;

        // 1. Unlock PC Mouse & Mobile Touch Map Dragging completely
        var mapDiv = document.getElementById('sdRealMap');
        if (mapDiv) {
            mapDiv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:1;cursor:grab;pointer-events:auto;';
            mapDiv.onmousedown = function(e) { e.stopPropagation(); };
        }

        // 2. Rename Sheet ID so NO old loop can ever fight your finger!
        var sheet = document.getElementById('sdSolidSheet');
        if (!sheet) return;
        sheet.id = 'sdClean3StageSheet';
        sheet.style.touchAction = 'none';
        sheet.style.willChange = 'transform';

        // Calculate exact pixel positions for your 3 exact stages
        var fullH = sheet.offsetHeight || 420;
        var posTop = 0;                        // Stage 3: Full options visible
        var posMid = Math.round(fullH * 0.34); // Stage 2: 2 inputs + 4 vehicle cards visible
        var posBot = Math.max(220, fullH - 148); // Stage 1: ONLY Pickup & Drop-off 2 inputs visible

        var curY = posMid, startY = 0, baseY = posMid, active = false, moved = false;
        function goStage(y, anim) {
            curY = y;
            sheet.style.transition = anim ? 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
            sheet.style.transform = 'translate3d(0,' + curY + 'px,0)';
        }
        goStage(posMid, false);

        // Quick chips open full stage automatically
        sheet.querySelectorAll('#fsChips span').forEach(function(ch) {
            ch.addEventListener('click', function() { goStage(posTop, true); });
        });

        function start(y, target) {
            if (target.tagName === 'INPUT' || target.tagName === 'SELECT') return;
            active = true; moved = false; startY = y; baseY = curY;
            sheet.style.transition = 'none';
        }
        function move(y, e) {
            if (!active) return;
            var dy = y - startY;
            if (Math.abs(dy) > 4) moved = true;
            if (moved) {
                if (e && e.cancelable) e.preventDefault();
                curY = Math.max(posTop, Math.min(posBot, baseY + dy));
                sheet.style.transform = 'translate3d(0,' + curY + 'px,0)';
            }
        }
        function end() {
            if (!active) return; active = false;
            if (!moved) return;
            var mid1 = (posTop + posMid) / 2;
            var mid2 = (posMid + posBot) / 2;
            goStage(curY < mid1 ? posTop : (curY < mid2 ? posMid : posBot), true);
        }

        sheet.addEventListener('touchstart', function(e) { start(e.touches.at(0).clientY, e.target); }, { passive: true });
        document.addEventListener('touchmove', function(e) { move(e.touches.at(0).clientY, e); }, { passive: false });
        document.addEventListener('touchend', end);
        sheet.addEventListener('mousedown', function(e) { start(e.clientY, e.target); });
        document.addEventListener('mousemove', function(e) { move(e.clientY, e); });
        document.addEventListener('mouseup', end);
    };
})();
