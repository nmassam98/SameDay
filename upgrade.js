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
(function polishTextsAndButton() {
    setInterval(function() {
        var sel = document.querySelector('.nav-btns select');
        var lang = sel ? sel.value : 'en';
        var p = document.querySelector('.hero-left p');
        if (p && lang === 'en' && p.textContent.indexOf('உங்கள் ஊரின் பெருமை') !== -1) {
            p.textContent = p.textContent.replace('உங்கள் ஊரின் பெருமை', 'Sri Lanka’s Fastest Everyday Super App');
        }
        document.querySelectorAll('.gps-btn').forEach(function(btn) {
            if (btn.textContent.indexOf('Detect') !== -1 && btn.textContent !== '📍 Detect My Current Live Location') {
                btn.textContent = '📍 Detect My Current Live Location';
            }
        });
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
(function lockTextsZeroBlink() {
    setInterval(function() {
        var sel = document.querySelector('.nav-btns select');
        var lang = sel ? sel.value : 'en';
        var p = document.querySelector('.hero-left p');
        if (p && lang === 'en' && p.textContent.indexOf('உங்கள் ஊரின் பெருமை') !== -1) {
            p.textContent = p.textContent.replace('உங்கள் ஊரின் பெருமை', 'Sri Lanka’s Fastest Everyday Super App');
        }
        document.querySelectorAll('.gps-btn').forEach(function(btn) {
            if (btn.textContent.indexOf('Detect') !== -1 && btn.textContent !== '📍 Detect My Current Live Location') {
                btn.textContent = '📍 Detect My Current Live Location';
            }
        });
    }, 20);
})();
if (typeof copyText !== 'undefined' && copyText.en) {
    copyText.en.p = 'Sri Lanka’s Fastest Everyday Super App • Ride, send island-wide COD parcels, hire mini lorries, order hot food, rent self-drive cars, or shop online — all in one fast app!';
}
setInterval(function() {
    document.querySelectorAll('.gps-btn').forEach(function(btn) {
        if (btn.textContent.indexOf('Detect') !== -1 && btn.textContent !== '📍 Detect My Current Live Location') {
            btn.textContent = '📍 Detect My Current Live Location';
        }
    });
}, 15);
(function zeroBlinkPermanentFix() {
    setInterval(function() {
        // 1. Hide old blinking <p> and show static clean <p>
        var oldP = document.querySelector('.hero-left p:not(#sdCleanP)');
        if (oldP) {
            oldP.style.display = 'none';
            if (!document.getElementById('sdCleanP')) {
                var newP = document.createElement('p');
                newP.id = 'sdCleanP';
                newP.style.cssText = oldP.style.cssText;
                newP.textContent = 'Sri Lanka’s Fastest Everyday Super App • Ride, send island-wide COD parcels, hire mini lorries, order hot food, rent self-drive cars, or shop online — all in one fast app!';
                oldP.parentElement.insertBefore(newP, oldP);
            }
        }
        // 2. Hide old blinking .gps-btn and show static clean button
        document.querySelectorAll('.gps-btn:not(.sd-clean-gps)').forEach(function(oldBtn) {
            oldBtn.style.display = 'none';
            if (!oldBtn.parentElement.querySelector('.sd-clean-gps')) {
                var newBtn = document.createElement('button');
                newBtn.className = 'gps-btn sd-clean-gps';
                newBtn.textContent = '📍 Detect My Current Live Location';
                newBtn.onclick = function(e) { e.preventDefault(); oldBtn.click(); };
                oldBtn.parentElement.insertBefore(newBtn, oldBtn);
            }
        });
    }, 200);
})();
setInterval(function() {
    var cp = document.getElementById('sdCleanP');
    if (cp) cp.style.display = 'block';
}, 200);
setInterval(function() {
    document.querySelectorAll('.hero-left p:not(#sdCleanP)').forEach(function(el) { el.remove(); });
    var cp = document.getElementById('sdCleanP');
    if (cp) cp.style.display = 'block';
}, 50);
setInterval(function() {
    var h1 = document.querySelector('.hero-left h1');
    if (h1 && !document.getElementById('sdCleanP')) {
        var np = document.createElement('p');
        np.id = 'sdCleanP';
        np.style.cssText = 'color:#475569;font-size:0.95rem;margin-bottom:18px;display:block;';
        np.textContent = 'Sri Lanka’s Fastest Everyday Super App • Ride, send island-wide COD parcels, hire mini lorries, order hot food, rent self-drive cars, or shop online — all in one fast app!';
        h1.insertAdjacentElement('afterend', np);
    }
}, 200);
(function singleCodeZeroBlinkHero() {
    setInterval(function() {
        var hero = document.querySelector('.hero-left');
        if (!hero) return;
        Array.from(hero.children).forEach(function(ch) {
            if (ch.id !== 'sdHeroClean') ch.style.display = 'none';
        });
        if (!document.getElementById('sdHeroClean')) {
            var box = document.createElement('div');
            box.id = 'sdHeroClean';
            box.innerHTML = '<div class="hero-badge">● Live in Kinniya • Expanding Island-wide</div><h1 style="font-size:2.3rem;font-weight:800;line-height:1.18;margin-bottom:14px;">Sri Lanka’s <span style="color:#ea580c;">All-in-One Super App.</span></h1><p style="font-size:0.95rem;margin-bottom:18px;">Sri Lanka’s Fastest Everyday Super App • Ride, send island-wide COD parcels, hire mini lorries, order hot food, rent self-drive cars, or shop online — all in one fast app!</p><div class="stat-row"><div class="stat-box"><strong>6-in-1</strong><span>Everyday Services</span></div><div class="stat-box"><strong>0%</strong><span>Driver Commission</span></div><div class="stat-box"><strong>Same-Day</strong><span>COD Settlement</span></div></div>';
            hero.prepend(box);
        }
    }, 100);
})();
setInterval(function() {
    var hero = document.querySelector('.hero-left');
    if (hero && hero.lastElementChild && hero.lastElementChild.id !== 'sdHeroClean') {
        hero.lastElementChild.style.display = 'block';
    }
}, 100);
(function cleanHeroWithDealsCard() {
    setInterval(function() {
        var hero = document.querySelector('.hero-left');
        if (!hero) return;
        Array.from(hero.children).forEach(function(ch, idx) {
            if (ch.id !== 'sdHeroClean' && idx !== hero.children.length - 1) {
                ch.style.display = 'none';
            }
        });
        if (!document.getElementById('sdHeroClean')) {
            var box = document.createElement('div');
            box.id = 'sdHeroClean';
            box.innerHTML = '<div class="hero-badge">● Live in Kinniya • Expanding Island-wide</div><h1 style="font-size:2.3rem;font-weight:800;line-height:1.18;margin-bottom:14px;">Sri Lanka’s <span style="color:#ea580c;">All-in-One Super App.</span></h1><p style="font-size:0.95rem;margin-bottom:18px;">Sri Lanka’s Fastest Everyday Super App • Ride, send island-wide COD parcels, hire mini lorries, order hot food, rent self-drive cars, or shop online — all in one fast app!</p><div class="stat-row"><div class="stat-box"><strong>6-in-1</strong><span>Everyday Services</span></div><div class="stat-box"><strong>0%</strong><span>Driver Commission</span></div><div class="stat-box"><strong>Same-Day</strong><span>COD Settlement</span></div></div>';
            hero.prepend(box);
        }
    }, 100);
})();
