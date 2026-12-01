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
window.openServiceFullScreen = function(tab) {
    var ov = document.getElementById('sdFullScreenOverlay');
    ov.style.display = 'block';
    if (tab !== 'ride') {
        var titles = { food: '🍔 Order Foods to the Door-step', courier: '📦 Send Parcels with Same-Day Courier', rental: '🚗 Self-Drive Rentals', ahead: '✈️ Book Ahead', truck: '🚚 Mini Lorry & Heavy Cargo', activity: '🧾 My Rides & Orders Activity', account: '👤 SameDay Account & Partner Portal' };
        ov.innerHTML = '<div style="max-width:650px;margin:0 auto;padding:16px 16px 75px;"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;"><button onclick="document.getElementById(\'sdFullScreenOverlay\').style.display=\'none\'" style="background:#ff5e62;color:#fff;border:none;padding:8px 14px;border-radius:12px;font-weight:700;cursor:pointer;">← Home</button><h3>' + (titles[tab] || 'SameDay') + '</h3><span></span></div><div id="sdFsBody"></div></div><div style="position:fixed;bottom:0;left:0;right:0;z-index:100;background:#fff;border-top:1px solid #cbd5e1;display:grid;grid-template-columns:repeat(3,1fr);padding:10px 0;text-align:center;font-size:0.76rem;font-weight:700;color:#0f172a;"><div onclick="document.getElementById(\'sdFullScreenOverlay\').style.display=\'none\'" style="cursor:pointer;">🏠 Home</div><div onclick="window.openServiceFullScreen(\'activity\')" style="cursor:pointer;color:' + (tab==='activity'?'#16a34a':'inherit') + ';">🧾 Activity</div><div onclick="window.openServiceFullScreen(\'account\')" style="cursor:pointer;color:' + (tab==='account'?'#16a34a':'inherit') + ';">👤 Account</div></div>';
        var body = document.getElementById('sdFsBody');
        if (tab === 'account') {
            body.innerHTML = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;"><button onclick="document.getElementById(\'custBox\').style.display=\'block\';document.getElementById(\'partBox\').style.display=\'none\';" style="padding:11px;border-radius:10px;background:#16a34a;color:#fff;border:none;font-weight:700;cursor:pointer;">👤 Customer Sign In</button><button onclick="document.getElementById(\'partBox\').style.display=\'block\';document.getElementById(\'custBox\').style.display=\'none\';" style="padding:11px;border-radius:10px;background:#0f172a;color:#fff;border:none;font-weight:700;cursor:pointer;">🛺 Partner / Driver Mode</button></div><div id="custBox"><input id="cPhone" class="sd-fs-inp" placeholder="Mobile Number (+94 7X XXX XXXX)"><input id="cName" class="sd-fs-inp" placeholder="Full Name"><button onclick="alert(\'✅ SMS OTP Sent to \' + document.getElementById(\'cPhone\').value)" style="width:100%;padding:12px;border-radius:10px;background:#16a34a;color:#fff;border:none;font-weight:700;cursor:pointer;">Send SMS OTP Code</button></div><div id="partBox" style="display:none;"><input id="pName" class="sd-fs-inp" placeholder="Partner Name & Vehicle No"><select id="pVeh" class="sd-fs-inp"><option value="Tuk-Tuk">🛺 Tuk-Tuk</option><option value="Bike">🏍️ Moto Bike</option><option value="Car">🚗 Mini Car AC</option><option value="Van">🚐 Family Van</option></select><button id="goOnlineBtn" style="width:100%;padding:12px;border-radius:10px;background:#16a34a;color:#fff;border:none;font-weight:700;cursor:pointer;">🟢 Go Online & Share Live GPS on Map</button></div>';
            document.getElementById('goOnlineBtn').onclick = function() {
                this.textContent = '🟢 Broadcasting Live GPS to Customers...';
                navigator.geolocation.watchPosition(function(p) {
                    if (typeof db !== 'undefined' && db) db.ref('live_partners/' + (document.getElementById('pName').value || 'Partner1')).set({ lat: p.coords.latitude, lng: p.coords.longitude, veh: document.getElementById('pVeh').value, ts: Date.now() });
                });
            };
        } else {
            body.innerHTML = '<input id="fsG1" class="sd-fs-inp" placeholder="Pickup / Items / Details"><input id="fsG2" class="sd-fs-inp" placeholder="Delivery Address & Phone"><button onclick="window.sdGoWA(\'' + (titles[tab] || tab) + ': \' + document.getElementById(\'fsG1\').value + \' -> \' + document.getElementById(\'fsG2\').value)" style="width:100%;padding:12px;border-radius:12px;background:#16a34a;color:#fff;border:none;font-weight:700;cursor:pointer;">Confirm via WhatsApp</button>';
        }
        return;
    }
    window.renderDraggableRideView(ov);
};
window.renderDraggableRideView = function(ov) {
    var fleet = [
        { n: 'Tuk-Tuk', sub: '2 min', b: 150, k: 90, img: window.sd3D('Travel%20and%20places/Auto%20Rickshaw.png') },
        { n: 'Moto Bike', sub: '1 min', b: 100, k: 60, img: window.sd3D('Travel%20and%20places/Motor%20Scooter.png') },
        { n: 'Mini Car AC', sub: '4 min', b: 300, k: 140, img: window.sd3D('Travel%20and%20places/Automobile.png') },
        { n: 'Family Van', sub: '6 min', b: 650, k: 200, img: window.sd3D('Travel%20and%20places/Minibus.png') }
    ];
    var sel = fleet.at(0), km = 3.0;
    ov.innerHTML = '<div style="position:fixed;inset:0;overflow:hidden;"><iframe id="sdFsMap" src="' + window.sdMapUrl(8.4981, 81.1818) + '" style="position:absolute;top:-15px;left:0;width:100%;height:calc(100% + 40px);border:0;"></iframe><button onclick="document.getElementById(\'sdFullScreenOverlay\').style.display=\'none\'" style="position:absolute;top:14px;left:14px;z-index:10;background:#0f172a;color:#fff;border:none;padding:9px 15px;border-radius:20px;font-weight:700;box-shadow:0 4px 12px rgba(0,0,0,0.3);cursor:pointer;">← Home</button><button id="sdFsGps" style="position:absolute;top:14px;right:14px;z-index:10;background:#fff;color:#0f172a;border:1px solid #cbd5e1;padding:9px 14px;border-radius:20px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,0.25);cursor:pointer;">🎯 Live GPS</button><div id="sdLiveRadar" style="position:absolute;top:58px;left:14px;z-index:10;background:rgba(15,23,42,0.88);color:#22c55e;padding:5px 11px;border-radius:14px;font-size:0.72rem;font-weight:700;">🟢 4 SameDay Partners Nearby</div><div id="sdDragSheet" style="position:fixed;bottom:52px;left:0;right:0;z-index:20;background:#ffffff;color:#0f172a;border-top-left-radius:24px;border-top-right-radius:24px;padding:10px 16px 14px;box-shadow:0 -10px 30px rgba(0,0,0,0.28);max-width:650px;margin:0 auto;transform:translate3d(0,0,0);transition:transform 0.22s cubic-bezier(0.22,1,0.36,1);will-change:transform;"><div id="sdDragHandle" style="padding:6px 0 12px;cursor:grab;touch-action:none;text-align:center;"><div style="width:48px;height:5px;background:#94a3b8;border-radius:5px;margin:0 auto;"></div><span style="font-size:0.68rem;color:#64748b;">Hold & drag down for full map • Drag up for options</span></div><input id="fsFrom" class="sd-fs-inp" placeholder="🟢 Pickup Location"><input id="fsTo" class="sd-fs-inp" placeholder="🔍 Where to?"><div id="fsChips" style="margin-bottom:6px;"></div><div class="sd-veh-grid" id="fsGrid"></div><div style="display:flex;gap:8px;align-items:center;margin:6px 0;"><select id="fsPay" class="sd-fs-inp" style="margin:0;flex:1;"><option>💵 Cash</option><option>💳 Card</option></select><div id="fsFare" style="padding:10px 12px;border-radius:12px;background:rgba(34,197,94,0.16);border:1px solid #16a34a;font-weight:800;color:#16a34a;white-space:nowrap;"></div></div><button id="fsGo" style="width:100%;padding:12px;border-radius:14px;background:#16a34a;color:#fff;border:none;font-weight:700;font-size:1rem;cursor:pointer;"></button></div><div style="position:fixed;bottom:0;left:0;right:0;height:52px;z-index:30;background:#ffffff;border-top:1px solid #cbd5e1;display:grid;grid-template-columns:repeat(3,1fr);align-items:center;text-align:center;font-size:0.76rem;font-weight:700;color:#0f172a;"><div onclick="document.getElementById(\'sdFullScreenOverlay\').style.display=\'none\'" style="cursor:pointer;color:#16a34a;">🏠 Home</div><div onclick="window.openServiceFullScreen(\'activity\')" style="cursor:pointer;">🧾 Activity</div><div onclick="window.openServiceFullScreen(\'account\')" style="cursor:pointer;">👤 Account</div></div></div>';

    var sheet = document.getElementById('sdDragSheet'), handle = document.getElementById('sdDragHandle'), startY = 0, collapsed = false;
    handle.ontouchstart = function(e) { startY = e.touches.at(0).clientY; sheet.style.transition = 'none'; };
    handle.ontouchmove = function(e) { var dy = e.touches.at(0).clientY - startY; if (dy > 0) sheet.style.transform = 'translate3d(0,' + Math.min(dy, 310) + 'px,0)'; };
    handle.ontouchend = function(e) { sheet.style.transition = 'transform 0.22s cubic-bezier(0.22,1,0.36,1)'; var dy = e.changedTouches.at(0).clientY - startY; collapsed = dy > 60 ? true : (dy < -40 ? false : collapsed); sheet.style.transform = collapsed ? 'translate3d(0,300px,0)' : 'translate3d(0,0,0)'; };
    handle.onclick = function() { collapsed = !collapsed; sheet.style.transform = collapsed ? 'translate3d(0,300px,0)' : 'translate3d(0,0,0)'; };

    document.getElementById('sdFsGps').onclick = function() { this.textContent = '⏳ Locating...'; navigator.geolocation.getCurrentPosition(function(p) { document.getElementById('fsFrom').value = p.coords.latitude.toFixed(5) + ', ' + p.coords.longitude.toFixed(5); document.getElementById('sdFsMap').src = window.sdMapUrl(p.coords.latitude, p.coords.longitude); document.getElementById('sdFsGps').textContent = '🎯 Live Locked'; }); };
    [['Kinniya Hospital', 2.5], ['Kinniya Bridge', 3.8], ['Trincomalee Town', 18.5]].forEach(function(q) { var ch = document.createElement('span'); ch.textContent = '📍 ' + q.at(0); ch.style.cssText = 'display:inline-block;background:#ffedd5;color:#ea580c;padding:4px 10px;border-radius:12px;font-size:0.74rem;font-weight:700;margin:0 5px 4px 0;cursor:pointer;'; ch.onclick = function() { document.getElementById('fsTo').value = q.at(0); km = q.at(1); up(); }; document.getElementById('fsChips').appendChild(ch); });
    fleet.forEach(function(v, i) { var card = document.createElement('div'); card.className = 'sd-veh-card' + (i === 0 ? ' active' : ''); card.innerHTML = '<img src="' + v.img + '" width="34"><div><strong style="display:block;">' + v.n + '</strong><span style="color:#16a34a;font-size:0.72rem;font-weight:700;">' + v.sub + '</span></div>'; card.onclick = function() { document.querySelectorAll('.sd-veh-card').forEach(function(z) { z.classList.remove('active'); }); card.classList.add('active'); sel = v; up(); }; document.getElementById('fsGrid').appendChild(card); });
    function up() { var tot = Math.round(sel.b + km * sel.k); document.getElementById('fsFare').textContent = km + ' km • LKR ' + tot; document.getElementById('fsGo').textContent = 'Request ' + sel.n + ' (LKR ' + tot + ')'; }
    document.getElementById('fsGo').onclick = function() { window.sdGoWA('Same-Day Ride: ' + sel.n + ' | ' + document.getElementById('fsFrom').value + ' -> ' + document.getElementById('fsTo').value); };
    up();
};
(function samedayV9Part1() {
    var css = `
        /* 1. Top Navbar Items as Clean Pill Cards (Zero Blink, Light/Dark Safe) */
        .nav-links { display: flex !important; gap: 6px !important; flex-wrap: wrap !important; }
        .nav-item {
            background: rgba(148,163,184,0.16) !important; border: 1px solid rgba(148,163,184,0.35) !important;
            border-radius: 14px !important; padding: 5px 11px !important; font-weight: 700 !important;
            transition: transform 0.15s, background 0.15s !important;
        }
        .nav-item.active { background: linear-gradient(135deg, #ff914d, #ff5e62) !important; color: #fff !important; border-color: transparent !important; }

        /* 2. Compass Heading Beam (Shows phone direction on map) */
        #sdCompassCone {
            position: absolute; top: 44%; left: 50%; width: 70px; height: 70px; margin-left: -35px; margin-top: -35px;
            pointer-events: none; z-index: 6; transform-origin: 50% 50%;
            background: conic-gradient(from -25deg at 50% 50%, rgba(37,99,235,0.45) 0deg, rgba(37,99,235,0.45) 50deg, transparent 52deg);
            border-radius: 50%;
        }
        #sdCompassDot {
            position: absolute; top: 50%; left: 50%; width: 16px; height: 16px; margin: -8px 0 0 -8px;
            background: #2563eb; border: 3px solid #fff; border-radius: 50%; box-shadow: 0 0 10px rgba(37,99,235,0.8);
        }

        /* 3. Floating Target GPS Button attached above Draggable Sheet */
        #sdFloatTarget {
            position: absolute; top: -54px; right: 14px; width: 44px; height: 44px; border-radius: 50%;
            background: #ffffff; color: #0f172a; border: 1px solid #cbd5e1;
            box-shadow: 0 4px 14px rgba(0,0,0,0.22); display: flex; align-items: center; justify-content: center;
            font-size: 1.25rem; cursor: pointer; z-index: 25;
        }
        body:not(.light-mode) #sdFloatTarget { background: #121a2b; color: #fff; border-color: #334155; }
    `;
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
(function loadMapEngineForSameDay() {
    if (!document.getElementById('sdLeafletCss')) {
        var lcss = document.createElement('link'); lcss.id = 'sdLeafletCss'; lcss.rel = 'stylesheet';
        lcss.href = ['https://unpkg.', 'com/leaflet@1.9.4/dist/leaflet.css'].join('');
        document.head.appendChild(lcss);
    }
    if (typeof L === 'undefined' && !document.getElementById('sdLeafletJs')) {
        var ljs = document.createElement('script'); ljs.id = 'sdLeafletJs';
        ljs.src = ['https://unpkg.', 'com/leaflet@1.9.4/dist/leaflet.js'].join('');
        document.head.appendChild(ljs);
    }
    var st = document.createElement('style');
    st.textContent = '.sd-user-loc{position:relative;width:44px;height:44px}.sd-user-cone{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from -25deg at 50% 50%,rgba(37,99,235,0.5) 0deg,rgba(37,99,235,0.5) 50deg,transparent 52deg);transform-origin:50% 50%}.sd-user-dot{position:absolute;top:14px;left:14px;width:16px;height:16px;background:#2563eb;border:3px solid #fff;border-radius:50%;box-shadow:0 0 10px rgba(37,99,235,0.9)}';
    document.head.appendChild(st);
})();
window.renderDraggableRideView = function(ov) {
    var isLight = document.body.classList.contains('light-mode');
    var sheetBg = isLight ? '#ffffff' : '#121a2b', sheetTxt = isLight ? '#0f172a' : '#f8fafc';
    var fleet = [
        { n: 'Tuk-Tuk', sub: '2 min', b: 150, k: 90, img: window.sd3D('Travel%20and%20places/Auto%20Rickshaw.png') },
        { n: 'Moto Bike', sub: '1 min', b: 100, k: 60, img: window.sd3D('Travel%20and%20places/Motor%20Scooter.png') },
        { n: 'Mini Car AC', sub: '4 min', b: 300, k: 140, img: window.sd3D('Travel%20and%20places/Automobile.png') },
        { n: 'Family Van', sub: '6 min', b: 650, k: 200, img: window.sd3D('Travel%20and%20places/Minibus.png') }
    ];
    var sel = fleet.at(0), km = 3.0;
    var iHome = window.sd3D('Travel%20and%20places/House.png'), iAct = window.sd3D('Objects/Receipt.png'), iAcc = window.sd3D('People/Bust%20in%20Silhouette.png');

    ov.innerHTML = '<div id="sdRealMap" style="position:fixed;inset:0;width:100vw;height:100vh;z-index:1;"></div><button onclick="document.getElementById(\'sdFullScreenOverlay\').style.display=\'none\'" style="position:fixed;top:14px;left:14px;z-index:10;background:#0f172a;color:#fff;border:none;padding:9px 15px;border-radius:20px;font-weight:700;box-shadow:0 4px 12px rgba(0,0,0,0.3);cursor:pointer;">← Home</button><div style="position:fixed;top:14px;right:14px;z-index:10;background:rgba(15,23,42,0.9);color:#22c55e;padding:7px 12px;border-radius:18px;font-size:0.74rem;font-weight:700;">🟢 4 Partners Live</div><div id="sdDragSheet" style="position:fixed;bottom:58px;left:0;right:0;z-index:20;background:' + sheetBg + ';color:' + sheetTxt + ';border-top-left-radius:24px;border-top-right-radius:24px;padding:6px 16px 14px;box-shadow:0 -10px 30px rgba(0,0,0,0.32);max-width:650px;margin:0 auto;transform:translate3d(0,140px,0);transition:transform 0.2s cubic-bezier(0.22,1,0.36,1);will-change:transform;user-select:none;-webkit-user-select:none;"><button id="sdFloatTarget" title="Detect My Current Live Location">🎯</button><div id="sdDragHandle" style="padding:12px 0 14px;cursor:grab;touch-action:none;text-align:center;"><div style="width:52px;height:5px;background:#94a3b8;border-radius:5px;margin:0 auto;"></div></div><input id="fsFrom" class="sd-fs-inp" placeholder="🟢 Pickup Location (Tap 🎯 above)"><input id="fsTo" class="sd-fs-inp" placeholder="🔍 Where to? (Drop-off)"><div id="fsChips" style="margin-bottom:6px;"></div><div class="sd-veh-grid" id="fsGrid"></div><div style="display:flex;gap:8px;align-items:center;margin:6px 0;"><select id="fsPay" class="sd-fs-inp" style="margin:0;flex:1;"><option>💵 Cash</option><option>💳 Card</option></select><div id="fsFare" style="padding:10px 12px;border-radius:12px;background:rgba(34,197,94,0.16);border:1px solid #16a34a;font-weight:800;color:#16a34a;white-space:nowrap;"></div></div><button id="fsGo" style="width:100%;padding:12px;border-radius:14px;background:#16a34a;color:#fff;border:none;font-weight:700;font-size:1rem;cursor:pointer;"></button></div><div style="position:fixed;bottom:0;left:0;right:0;height:58px;z-index:30;background:' + sheetBg + ';color:' + sheetTxt + ';border-top:1px solid rgba(148,163,184,0.35);display:grid;grid-template-columns:repeat(3,1fr);align-items:center;text-align:center;font-size:0.72rem;font-weight:700;"><div onclick="document.getElementById(\'sdFullScreenOverlay\').style.display=\'none\'" style="cursor:pointer;color:#16a34a;"><img src="' + iHome + '" width="22" style="display:block;margin:0 auto 2px;">Home</div><div onclick="window.openServiceFullScreen(\'activity\')" style="cursor:pointer;"><img src="' + iAct + '" width="22" style="display:block;margin:0 auto 2px;">Activity</div><div onclick="window.openServiceFullScreen(\'account\')" style="cursor:pointer;"><img src="' + iAcc + '" width="22" style="display:block;margin:0 auto 2px;">Account</div></div>';

    var map, userMarker;
    function initVectorMap(lat, lng) {
        if (typeof L === 'undefined') { setTimeout(function() { initVectorMap(lat, lng); }, 150); return; }
        map = L.map('sdRealMap', { zoomControl: false }).setView([lat, lng], 16);
        L.tileLayer(['https://a.tile.', 'openstreetmap.', 'org/{z}/{x}/{y}.png'].join('')).addTo(map);
        var uIcon = L.divIcon({ className: '', html: '<div class="sd-user-loc"><div class="sd-user-cone" id="sdLiveCone"></div><div class="sd-user-dot"></div></div>', iconSize: new Array(44, 44), iconAnchor: new Array(22, 22) });
        userMarker = L.marker([lat, lng], { icon: uIcon }).addTo(map);
    }
    initVectorMap(8.4981, 81.1818);
    window.addEventListener('deviceorientation', function(ev) { var cone = document.getElementById('sdLiveCone'); if (cone && ev.alpha !== null) cone.style.transform = 'rotate(' + (360 - ev.alpha) + 'deg)'; });

    var sheet = document.getElementById('sdDragSheet'), handle = document.getElementById('sdDragHandle'), curY = 140, startY = 0, baseY = 140, dragging = false;
    function setSheetY(y, anim) { curY = Math.max(0, Math.min(315, y)); sheet.style.transition = anim ? 'transform 0.2s cubic-bezier(0.22,1,0.36,1)' : 'none'; sheet.style.transform = 'translate3d(0,' + curY + 'px,0)'; }
    handle.addEventListener('touchstart', function(e) { e.stopPropagation(); dragging = true; startY = e.touches.at(0).clientY; baseY = curY; }, { passive: true });
    handle.addEventListener('touchmove', function(e) { if (!dragging) return; e.preventDefault(); e.stopPropagation(); setSheetY(baseY + (e.touches.at(0).clientY - startY), false); }, { passive: false });
    handle.addEventListener('touchend', function() { if (!dragging) return; dragging = false; setSheetY(curY < 70 ? 0 : (curY < 225 ? 140 : 315), true); });
    handle.addEventListener('mousedown', function(e) { e.preventDefault(); e.stopPropagation(); dragging = true; startY = e.clientY; baseY = curY; function mm(ev) { if (dragging) { ev.preventDefault(); setSheetY(baseY + (ev.clientY - startY), false); } } function mu() { dragging = false; window.removeEventListener('mousemove', mm); window.removeEventListener('mouseup', mu); setSheetY(curY < 70 ? 0 : (curY < 225 ? 140 : 315), true); } window.addEventListener('mousemove', mm); window.addEventListener('mouseup', mu); });

    document.getElementById('sdFloatTarget').onclick = function() { this.textContent = '⏳'; navigator.geolocation.getCurrentPosition(function(p) { var la = p.coords.latitude, ln = p.coords.longitude; document.getElementById('fsFrom').value = la.toFixed(5) + ', ' + ln.toFixed(5); if (map && userMarker) { map.setView([la, ln], 17); userMarker.setLatLng([la, ln]); } document.getElementById('sdFloatTarget').textContent = '🎯'; }); };
    [['Kinniya Hospital', 2.5], ['Kinniya Bridge', 3.8], ['Trincomalee Town', 18.5]].forEach(function(q) { var ch = document.createElement('span'); ch.textContent = '📍 ' + q.at(0); ch.style.cssText = 'display:inline-block;background:#ffedd5;color:#ea580c;padding:4px 10px;border-radius:12px;font-size:0.74rem;font-weight:700;margin:0 5px 4px 0;cursor:pointer;'; ch.onclick = function() { document.getElementById('fsTo').value = q.at(0); km = q.at(1); up(); setSheetY(0, true); }; document.getElementById('fsChips').appendChild(ch); });
    fleet.forEach(function(v, i) { var card = document.createElement('div'); card.className = 'sd-veh-card' + (i === 0 ? ' active' : ''); card.innerHTML = '<img src="' + v.img + '" width="34"><div><strong style="display:block;">' + v.n + '</strong><span style="color:#16a34a;font-size:0.72rem;font-weight:700;">' + v.sub + '</span></div>'; card.onclick = function() { document.querySelectorAll('.sd-veh-card').forEach(function(z) { z.classList.remove('active'); }); card.classList.add('active'); sel = v; up(); }; document.getElementById('fsGrid').appendChild(card); });
    function up() { var tot = Math.round(sel.b + km * sel.k); document.getElementById('fsFare').textContent = km + ' km • LKR ' + tot; document.getElementById('fsGo').textContent = 'Request ' + sel.n + ' (LKR ' + tot + ')'; }
    document.getElementById('fsGo').onclick = function() { window.sdGoWA('Same-Day Ride: ' + sel.n + ' | ' + document.getElementById('fsFrom').value + ' -> ' + document.getElementById('fsTo').value); };
    up();
};
// 120fps Universal Mobile Touch & Pointer Drag Engine for Ride Bottom Sheet
setInterval(function() {
    var sheet = document.getElementById('sdDragSheet');
    var handle = document.getElementById('sdDragHandle');
    if (!sheet || !handle || sheet.dataset.touchFixed) return;
    sheet.dataset.touchFixed = '1';
    handle.style.padding = '16px 0 18px';
    handle.style.touchAction = 'none';

    var curY = 140, startY = 0, baseY = 140, active = false;
    function moveSheet(y, smooth) {
        curY = Math.max(0, Math.min(315, y));
        sheet.style.transition = smooth ? 'transform 0.2s cubic-bezier(0.22,1,0.36,1)' : 'none';
        sheet.style.transform = 'translate3d(0,' + curY + 'px,0)';
    }
    handle.onpointerdown = function(e) {
        active = true; startY = e.clientY; baseY = curY;
        handle.setPointerCapture(e.pointerId);
    };
    handle.onpointermove = function(e) {
        if (active) moveSheet(baseY + (e.clientY - startY), false);
    };
    handle.onpointerup = function(e) {
        if (!active) return; active = false;
        try { handle.releasePointerCapture(e.pointerId); } catch (err) {}
        moveSheet(curY < 70 ? 0 : (curY < 225 ? 140 : 315), true);
    };
}, 300);
// Clean Single-Source 3-Stage Snap Drag (Top 0px • Middle 150px • Bottom 320px)
setInterval(function() {
    var sheet = document.getElementById('sdDragSheet');
    var oldHandle = document.getElementById('sdDragHandle');
    if (!sheet || !oldHandle || sheet.dataset.cleanDrag) return;
    sheet.dataset.cleanDrag = '1';

    // Clone handle to wipe out any conflicting old touch/mouse listeners
    var handle = oldHandle.cloneNode(true);
    handle.style.cssText = 'padding:16px 0 18px;cursor:grab;touch-action:none;text-align:center;';
    oldHandle.parentNode.replaceChild(handle, oldHandle);

    var curY = 150, startY = 0, baseY = 150, active = false;
    function setPos(y, anim) {
        curY = Math.max(0, Math.min(325, y));
        sheet.style.transition = anim ? 'transform 0.2s cubic-bezier(0.22,1,0.36,1)' : 'none';
        sheet.style.transform = 'translate3d(0,' + curY + 'px,0)';
    }
    setPos(150, false);

    handle.onpointerdown = function(e) { active = true; startY = e.clientY; baseY = curY; handle.setPointerCapture(e.pointerId); };
    handle.onpointermove = function(e) { if (active) setPos(baseY + (e.clientY - startY), false); };
    handle.onpointerup = function(e) {
        if (!active) return; active = false;
        try { handle.releasePointerCapture(e.pointerId); } catch (err) {}
        var target = curY < 75 ? 0 : (curY < 235 ? 150 : 325);
        setPos(target, true);
    };
}, 250);
(function samedayNeon4KAndNativeTouch() {
    var st = document.createElement('style');
    st.textContent = '.sd-adv-card{background:#f8fafc;border:1.5px solid rgba(255,94,98,0.45);border-radius:20px;padding:15px 12px;animation:sdAuroraGlow 3s infinite ease-in-out}.sd-top-2 .sd-adv-card img{width:76px;height:76px;margin-bottom:8px;filter:drop-shadow(0 8px 12px rgba(0,0,0,0.15))}.sd-bot-3 .sd-adv-card img{width:58px;height:58px;margin-bottom:6px}.sd-veh-card{flex-direction:column!important;text-align:center!important;padding:12px 8px!important;border-radius:18px!important;border:1.5px solid rgba(255,94,98,0.4)!important;animation:sdAuroraGlow 3.2s infinite ease-in-out}.sd-veh-card.active{border:2px solid #16a34a!important;background:rgba(34,197,94,0.16)!important}.sd-veh-card img{width:54px!important;height:54px!important;margin:0 auto 6px!important}body:not(.light-mode) .sd-adv-card,body:not(.light-mode) .sd-veh-card{background:#121a2b}';
    document.head.appendChild(st);

    setInterval(function() {
        var box = document.querySelector('.app-box');
        if (box && !box.dataset.big4kNeon) {
            box.dataset.big4kNeon = '1';
            var top2 = [{ id: 'ride', title: 'Same-Day Rides', sub: 'Let’s get moving • 2 min', img: window.sd3D('Travel%20and%20places/Automobile.png') }, { id: 'food', title: 'Order Foods', sub: 'To your doorstep', img: window.sd3D('Food/Hamburger.png') }];
            var bot3 = [{ id: 'courier', title: 'Send Parcels', sub: 'Same-Day Courier', img: window.sd3D('Objects/Package.png') }, { id: 'rental', title: 'Self-Drive', sub: 'Rentals', img: window.sd3D('Travel%20and%20places/Motor%20Scooter.png') }, { id: 'ahead', title: 'Book Ahead', sub: 'Schedule trip', img: window.sd3D('Travel%20and%20places/Calendar.png') }];
            var truckImg = window.sd3D('Travel%20and%20places/Delivery%20Truck.png');
            box.innerHTML = '<div style="background:rgba(59,130,246,0.12);border-radius:14px;padding:10px 14px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;font-size:0.82rem;"><span>🏷️ <strong>20% off</strong> 1st Same-Day Ride</span><span style="color:#2563eb;font-weight:700;">Kinniya Offer</span></div><h3 style="margin-bottom:12px;font-size:1.25rem;font-weight:800;">Choose your service.</h3><div class="sd-top-2">' + top2.map(function(x) { return '<div class="sd-adv-card" onclick="window.openServiceFullScreen(\'' + x.id + '\')"><img src="' + x.img + '"><strong style="font-size:0.98rem;">' + x.title + '</strong><span>' + x.sub + '</span></div>'; }).join('') + '</div><div class="sd-bot-3">' + bot3.map(function(x) { return '<div class="sd-adv-card" onclick="window.openServiceFullScreen(\'' + x.id + '\')"><img src="' + x.img + '"><strong>' + x.title + '</strong><span>' + x.sub + '</span></div>'; }).join('') + '</div><div onclick="window.openServiceFullScreen(\'truck\')" class="sd-adv-card" style="margin-top:10px;display:flex;flex-direction:row;align-items:center;justify-content:center;gap:12px;padding:11px;"><img src="' + truckImg + '" style="width:46px;height:46px;margin:0;"><div><strong>Mini Lorry & Heavy Cargo</strong><span>Island-wide goods transport</span></div></div>';
        }

        // Native Mobile Touch + Mouse 240Hz Spring Drag
        var sheet = document.getElementById('sdDragSheet'), oldH = document.getElementById('sdDragHandle');
        if (sheet && oldH && !sheet.dataset.nativeTouch) {
            sheet.dataset.nativeTouch = '1';
            var h = oldH.cloneNode(true);
            h.style.cssText = 'padding:20px 0 22px;cursor:grab;touch-action:none;text-align:center;';
            oldH.parentNode.replaceChild(h, oldH);

            var curY = 150, targetY = 150, startY = 0, baseY = 150, active = false, lastY = 0, lastT = 0, vel = 0;
            function loop() { if (!document.getElementById('sdDragSheet')) return; curY += (targetY - curY) * (active ? 0.75 : 0.25); sheet.style.transition = 'none'; sheet.style.transform = 'translate3d(0,' + curY.toFixed(2) + 'px,0)'; requestAnimationFrame(loop); }
            requestAnimationFrame(loop);

            function startDrag(y) { active = true; startY = lastY = y; baseY = curY; lastT = performance.now(); vel = 0; }
            function moveDrag(y) { if (!active) return; var now = performance.now(), dt = now - lastT; if (dt > 0) vel = (y - lastY) / dt; lastY = y; lastT = now; targetY = Math.max(0, Math.min(340, baseY + (y - startY))); }
            function endDrag() { if (!active) return; active = false; targetY = vel < -0.25 ? 0 : (vel > 0.25 ? 340 : (targetY < 75 ? 0 : (targetY > 250 ? 340 : targetY))); }

            h.addEventListener('touchstart', function(e) { e.stopPropagation(); startDrag(e.touches.at(0).clientY); }, { passive: true });
            h.addEventListener('touchmove', function(e) { e.preventDefault(); e.stopPropagation(); moveDrag(e.touches.at(0).clientY); }, { passive: false });
            h.addEventListener('touchend', function() { endDrag(); });
            h.addEventListener('mousedown', function(e) { e.preventDefault(); startDrag(e.clientY); function mm(ev) { moveDrag(ev.clientY); } function mu() { window.removeEventListener('mousemove', mm); window.removeEventListener('mouseup', mu); endDrag(); } window.addEventListener('mousemove', mm); window.addEventListener('mouseup', mu); });
        }
    }, 200);
})();
(function highestFps3StageSheetAnywhereDrag() {
    setInterval(function() {
        var sh = document.getElementById('sdSolidSheet') || document.getElementById('sdClean3StageSheet') || document.getElementById('sdRideSheetClean') || document.getElementById('sdDragSheet');
        if (!sh || sh.dataset.maxFpsDone) return;
        sh.dataset.maxFpsDone = '1';

        var isL = document.body.classList.contains('light-mode');
        sh.style.backgroundColor = isL ? '#ffffff' : '#121a2b';
        sh.style.color = isL ? '#0f172a' : '#f8fafc';
        sh.style.touchAction = 'none';
        sh.style.willChange = 'transform';

        var fullH = sh.offsetHeight || 420;
        var pTop = 0;                          // Stage 3: All options visible
        var pMid = Math.round(fullH * 0.34);   // Stage 2: 2 inputs + 4 vehicle cards visible
        var pBot = Math.max(220, fullH - 148); // Stage 1: ONLY Pickup & Drop-off 2 inputs visible

        var curY = pMid, targetY = pMid, startY = 0, baseY = pMid, active = false, moved = false;

        (function gpuLoop() {
            if (!document.body.contains(sh)) return;
            curY += (targetY - curY) * (active ? 0.92 : 0.28);
            sh.style.transition = 'none';
            sh.style.transform = 'translate3d(0,' + curY.toFixed(2) + 'px,0)';
            requestAnimationFrame(gpuLoop);
        })();

        function begin(y, t) {
            if (t.tagName === 'INPUT' || t.tagName === 'SELECT') return;
            active = true; moved = false; startY = y; baseY = curY;
        }
        function drag(y, e) {
            if (!active) return;
            var dy = y - startY;
            if (Math.abs(dy) > 4) moved = true;
            if (moved) {
                if (e && e.cancelable) e.preventDefault();
                targetY = Math.max(pTop, Math.min(pBot, baseY + dy));
            }
        }
        function release() {
            if (!active) return; active = false;
            if (!moved) return;
            targetY = targetY < (pTop + pMid) / 2 ? pTop : (targetY < (pMid + pBot) / 2 ? pMid : pBot);
        }

        sh.addEventListener('touchstart', function(e) { begin(e.touches.at(0).clientY, e.target); }, { passive: true });
        sh.addEventListener('touchmove', function(e) { drag(e.touches.at(0).clientY, e); }, { passive: false });
        sh.addEventListener('touchend', release);
        sh.addEventListener('mousedown', function(e) { begin(e.clientY, e.target); function mm(ev) { drag(ev.clientY, ev); } function mu() { window.removeEventListener('mousemove', mm); window.removeEventListener('mouseup', mu); release(); } window.addEventListener('mousemove', mm); window.addEventListener('mouseup', mu); });
    }, 200);
})();
(function androidAppWebViewCaptureDragFix() {
    var active = false, startY = 0, baseY = 140, curY = 140, targetY = 140, moved = false;

    function getSheet() {
        return document.getElementById('sdSolidSheet') || document.getElementById('sdClean3StageSheet') || document.getElementById('sdRideSheetClean') || document.getElementById('sdDragSheet');
    }

    (function appGpuLoop() {
        var sh = getSheet();
        if (sh && sh.dataset.appCapDone) {
            curY += (targetY - curY) * (active ? 0.95 : 0.3);
            sh.style.transition = 'none';
            sh.style.transform = 'translate3d(0,' + curY.toFixed(1) + 'px,0)';
        }
        requestAnimationFrame(appGpuLoop);
    })();

    document.addEventListener('touchstart', function(e) {
        var sh = getSheet();
        if (!sh || !sh.contains(e.target)) return;
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
        sh.dataset.appCapDone = '1';
        active = true; moved = false;
        startY = e.touches.at(0).clientY;
        baseY = curY;
    }, { capture: true, passive: true });

    document.addEventListener('touchmove', function(e) {
        if (!active) return;
        var dy = e.touches.at(0).clientY - startY;
        if (Math.abs(dy) > 3) moved = true;
        if (moved) {
            if (e.cancelable) e.preventDefault();
            e.stopPropagation();
            var sh = getSheet(), fullH = sh ? (sh.offsetHeight || 420) : 420;
            var pBot = Math.max(220, fullH - 148);
            targetY = Math.max(0, Math.min(pBot, baseY + dy));
        }
    }, { capture: true, passive: false });

    document.addEventListener('touchend', function() {
        if (!active) return;
        active = false;
        if (!moved) return;
        var sh = getSheet(), fullH = sh ? (sh.offsetHeight || 420) : 420;
        var pMid = Math.round(fullH * 0.34), pBot = Math.max(220, fullH - 148);
        targetY = targetY < pMid / 2 ? 0 : (targetY < (pMid + pBot) / 2 ? pMid : pBot);
    }, { capture: true });
})();
(function androidWebViewUnstoppable3StageSheet() {
    setInterval(function() {
        var sh = document.getElementById('sdSolidSheet') || document.getElementById('sdClean3StageSheet') || document.getElementById('sdRideSheetClean') || document.getElementById('sdDragSheet');
        if (!sh) return;
        // Rename ID immediately so NO old gpuLoop can lock transform!
        sh.id = 'sdAppFinalSheet';
        sh.style.touchAction = 'none';
        sh.style.userSelect = 'none';
        sh.style.webkitUserSelect = 'none';

        var fullH = sh.offsetHeight || 420;
        var pTop = 0, pMid = Math.round(fullH * 0.34), pBot = Math.max(220, fullH - 148);
        var curY = pMid, startY = 0, baseY = pMid, dragging = false, moved = false;

        function moveSheet(y, smooth) {
            curY = Math.max(pTop, Math.min(pBot, y));
            sh.style.transition = smooth ? 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
            sh.style.transform = 'translate3d(0,' + curY + 'px,0)';
        }
        moveSheet(pMid, false);

        sh.onpointerdown = function(e) {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
            dragging = true; moved = false; startY = e.clientY; baseY = curY;
            try { sh.setPointerCapture(e.pointerId); } catch (err) {}
        };
        sh.onpointermove = function(e) {
            if (!dragging) return;
            var dy = e.clientY - startY;
            if (Math.abs(dy) > 4) moved = true;
            if (moved) moveSheet(baseY + dy, false);
        };
        sh.onpointerup = function(e) {
            if (!dragging) return; dragging = false;
            try { sh.releasePointerCapture(e.pointerId); } catch (err) {}
            if (moved) {
                var snap = curY < (pTop + pMid) / 2 ? pTop : (curY < (pMid + pBot) / 2 ? pMid : pBot);
                moveSheet(snap, true);
            } else if (e.clientY - sh.getBoundingClientRect().top < 42) {
                // Also support single tap on top bar to cycle stages on any Android device
                moveSheet(curY === pMid ? pTop : (curY === pTop ? pBot : pMid), true);
            }
        };
    }, 200);
})();
(function freshAndroidClone3StageSheet() {
    setInterval(function() {
        var oldSh = document.getElementById('sdAppFinalSheet') || document.getElementById('sdSolidSheet') || document.getElementById('sdClean3StageSheet') || document.getElementById('sdRideSheetClean') || document.getElementById('sdDragSheet');
        if (!oldSh) return;

        // Clone sheet completely to wipe out ALL old stuck listeners & loops
        var sh = oldSh.cloneNode(true);
        sh.id = 'sdFreshAndroidSheet';
        sh.style.touchAction = 'none';
        sh.style.userSelect = 'none';
        oldSh.parentNode.replaceChild(sh, oldSh);

        var fullH = sh.offsetHeight || 420;
        var pTop = 0, pMid = Math.round(fullH * 0.34), pBot = Math.max(220, fullH - 148);
        var curY = pMid, startY = 0, baseY = pMid, active = false, moved = false;

        function setY(y, smooth) {
            curY = Math.max(pTop, Math.min(pBot, y));
            sh.style.transition = smooth ? 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
            sh.style.transform = 'translate3d(0,' + curY + 'px,0)';
        }
        setY(pMid, false);

        // Re-wire quick chips, vehicles, GPS & confirm button inside fresh sheet
        var km = 3.0, bRate = 150, kRate = 90, vName = 'Tuk-Tuk';
        var dMap = { 'Kinniya Hospital': 2.5, 'Kinniya Bridge': 3.8, 'Trincomalee Town': 18.5 };
        sh.querySelectorAll('#fsChips span').forEach(function(ch) {
            ch.onclick = function() { var p = ch.textContent.replace('📍 ', ''); sh.querySelector('#fsTo').value = p; km = dMap[p] || 3.0; upd(); setY(pTop, true); };
        });
        sh.querySelectorAll('.sd-veh-card').forEach(function(card, idx) {
            var rates = [[150,90,'Tuk-Tuk'],[100,60,'Moto Bike'],[300,140,'Mini Car AC'],[650,200,'Family Van']];
            card.onclick = function() { if (moved) return; sh.querySelectorAll('.sd-veh-card').forEach(function(z){z.classList.remove('active');}); card.classList.add('active'); bRate=rates[idx][0]; kRate=rates[idx][1]; vName=rates[idx][2]; upd(); };
        });
        function upd() { var tot = Math.round(bRate + km * kRate); sh.querySelector('#fsFare').textContent = km + ' km • LKR ' + tot; sh.querySelector('#fsGo').textContent = 'Request ' + vName + ' (LKR ' + tot + ')'; }
        sh.querySelector('#fsGo').onclick = function() { window.sdGoWA('Same-Day Ride: ' + vName + ' | ' + sh.querySelector('#fsFrom').value + ' -> ' + sh.querySelector('#fsTo').value); };

        // Direct Android WebView Touch Drag anywhere on sheet
        sh.addEventListener('touchstart', function(e) {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
            active = true; moved = false; startY = e.touches[0].clientY; baseY = curY; sh.style.transition = 'none';
        }, { passive: true });
        sh.addEventListener('touchmove', function(e) {
            if (!active) return;
            var dy = e.touches[0].clientY - startY;
            if (Math.abs(dy) > 4) moved = true;
            if (moved) { e.preventDefault(); setY(baseY + dy, false); }
        }, { passive: false });
        sh.addEventListener('touchend', function() {
            if (!active) return; active = false;
            if (moved) setY(curY < (pTop + pMid) / 2 ? pTop : (curY < (pMid + pBot) / 2 ? pMid : pBot), true);
        });
    }, 250);
})();
(function butterSmooth120HzAppAndPCMouse() {
    setInterval(function() {
        var sh = document.getElementById('sdFreshAndroidSheet');
        if (!sh || sh.dataset.mouseAndRafAdded) return;
        sh.dataset.mouseAndRafAdded = '1';
        sh.style.willChange = 'transform';

        var fullH = sh.offsetHeight || 420;
        var pTop = 0, pMid = Math.round(fullH * 0.34), pBot = Math.max(220, fullH - 148);
        var curY = pMid, targetY = pMid, startY = 0, baseY = pMid, active = false, moved = false;

        // 1. Hardware-Accelerated 120Hz / 240Hz GPU Frame Loop (Zero Lag!)
        (function frameLoop() {
            if (!document.body.contains(sh)) return;
            curY += (targetY - curY) * (active ? 0.96 : 0.32);
            sh.style.transition = 'none';
            sh.style.transform = 'translate3d(0,' + curY.toFixed(2) + 'px,0)';
            requestAnimationFrame(frameLoop);
        })();

        function down(y, t) { if (t.tagName === 'INPUT' || t.tagName === 'SELECT') return; active = true; moved = false; startY = y; baseY = curY; }
        function move(y, e) { if (!active) return; var dy = y - startY; if (Math.abs(dy) > 3) moved = true; if (moved) { if (e && e.cancelable) e.preventDefault(); targetY = Math.max(pTop, Math.min(pBot, baseY + dy)); } }
        function up() { if (!active) return; active = false; if (moved) targetY = targetY < (pTop + pMid) / 2 ? pTop : (targetY < (pMid + pBot) / 2 ? pMid : pBot); }

        // 2. Smooth Touch + PC Mouse Support
        sh.addEventListener('touchstart', function(e) { down(e.touches.item(0).clientY, e.target); }, { passive: true });
        sh.addEventListener('touchmove', function(e) { move(e.touches.item(0).clientY, e); }, { passive: false });
        sh.addEventListener('touchend', up);
        sh.addEventListener('mousedown', function(e) { down(e.clientY, e.target); });
        window.addEventListener('mousemove', function(e) { move(e.clientY, e); });
        window.addEventListener('mouseup', up);
    }, 200);
})();
(function mobileZeroLag120HzDirectGPU() {
    setInterval(function() {
        var sh = document.getElementById('sdFreshAndroidSheet');
        if (!sh || sh.dataset.zeroLagDone) return;
        sh.dataset.zeroLagDone = '1';

        // Clone once to stop old frameLoop() from fighting direct finger position
        var cleanSh = sh.cloneNode(true);
        cleanSh.id = 'sdZeroLagSheet';
        cleanSh.style.cssText += ';will-change:transform;backface-visibility:hidden;-webkit-backface-visibility:hidden;';
        sh.parentNode.replaceChild(cleanSh, sh);

        var fullH = cleanSh.offsetHeight || 420;
        var pTop = 0, pMid = Math.round(fullH * 0.34), pBot = Math.max(220, fullH - 148);
        var curY = pMid, startY = 0, baseY = pMid, active = false, moved = false;

        function setDirectY(y, snapAnim) {
            curY = Math.max(pTop, Math.min(pBot, y));
            cleanSh.style.transition = snapAnim ? 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
            cleanSh.style.transform = 'translate3d(0,' + curY + 'px,0)';
        }
        setDirectY(pMid, false);

        // Re-wire chips, vehicles & confirm button
        var km = 3.0, bRate = 150, kRate = 90, vName = 'Tuk-Tuk';
        var dMap = { 'Kinniya Hospital': 2.5, 'Kinniya Bridge': 3.8, 'Trincomalee Town': 18.5 };
        cleanSh.querySelectorAll('#fsChips span').forEach(function(ch) {
            ch.onclick = function() { var p = ch.textContent.replace('📍 ', ''); cleanSh.querySelector('#fsTo').value = p; km = dMap[p] || 3.0; upd(); setDirectY(pTop, true); };
        });
        cleanSh.querySelectorAll('.sd-veh-card').forEach(function(card, idx) {
            var rates = [[150,90,'Tuk-Tuk'],[100,60,'Moto Bike'],[300,140,'Mini Car AC'],[650,200,'Family Van']];
            card.onclick = function() { if (moved) return; cleanSh.querySelectorAll('.sd-veh-card').forEach(function(z){z.classList.remove('active');}); card.classList.add('active'); bRate=rates[idx]; kRate=rates[idx]; vName=rates[idx]; upd(); };
        });
        function upd() { var tot = Math.round(bRate + km * kRate); cleanSh.querySelector('#fsFare').textContent = km + ' km • LKR ' + tot; cleanSh.querySelector('#fsGo').textContent = 'Request ' + vName + ' (LKR ' + tot + ')'; }
        cleanSh.querySelector('#fsGo').onclick = function() { window.sdGoWA('Same-Day Ride: ' + vName + ' | ' + cleanSh.querySelector('#fsFrom').value + ' -> ' + cleanSh.querySelector('#fsTo').value); };

        // 1:1 Zero-Lag Direct Finger & Mouse Tracking
        function down(y, t) { if (t.tagName === 'INPUT' || t.tagName === 'SELECT') return; active = true; moved = false; startY = y; baseY = curY; cleanSh.style.boxShadow = 'none'; }
        function move(y, e) { if (!active) return; var dy = y - startY; if (Math.abs(dy) > 3) moved = true; if (moved) { if (e && e.cancelable) e.preventDefault(); setDirectY(baseY + dy, false); } }
        function up() { if (!active) return; active = false; cleanSh.style.boxShadow = '0 -10px 30px rgba(0,0,0,0.32)'; if (moved) setDirectY(curY < (pTop + pMid) / 2 ? pTop : (curY < (pMid + pBot) / 2 ? pMid : pBot), true); }

        cleanSh.addEventListener('touchstart', function(e) { down(e.touches.item(0).clientY, e.target); }, { passive: true });
        cleanSh.addEventListener('touchmove', function(e) { move(e.touches.item(0).clientY, e); }, { passive: false });
        cleanSh.addEventListener('touchend', up);
        cleanSh.addEventListener('mousedown', function(e) { down(e.clientY, e.target); });
        window.addEventListener('mousemove', function(e) { move(e.clientY, e); });
        window.addEventListener('mouseup', up);
    }, 250);
})();
(function samedayPinPickerAndVisibleCenterPart1() {
    var st = document.createElement('style');
    st.textContent = '.sd-inp-wrap{position:relative;margin-bottom:8px}.sd-inp-wrap input{margin-bottom:0!important;padding-right:68px!important}.sd-pin-pick-btn{position:absolute;right:6px;top:50%;transform:translateY(-50%);background:rgba(255,94,98,0.14);color:#ea580c;border:1px solid rgba(255,94,98,0.4);border-radius:8px;padding:5px 8px;font-size:0.72rem;font-weight:800;cursor:pointer}#sdCenterCrosshair{position:fixed;top:36%;left:50%;transform:translate(-50%,-100%);z-index:25;display:none;flex-direction:column;align-items:center;pointer-events:none}#sdCrosshairDone{position:fixed;bottom:74px;left:50%;transform:translateX(-50%);z-index:26;display:none;background:#0f172a;color:#fff;border:none;padding:12px 24px;border-radius:24px;font-weight:800;box-shadow:0 8px 20px rgba(0,0,0,0.35);cursor:pointer}';
    document.head.appendChild(st);

    window.sdCenterVisibleMap = function(m, la, ln, zoom) {
        if (!m) return;
        m.setView([la, ln], zoom || 16, { animate: false });
        // Offset downward so your Blue Dot sits dead-center in the VISIBLE top half above the Middle Sheet!
        setTimeout(function() { m.panBy(new Array(0, 115), { animate: true }); }, 60);
    };
})();
(function samedayPinPickerAndVisibleCenterPart2() {
    var bootTimer = setInterval(function() {
        var sh = document.getElementById('sdZeroLagSheet') || document.getElementById('sdFreshAndroidSheet');
        if (!sh || sh.dataset.v12Ready) return;
        sh.dataset.v12Ready = '1';

        // 1. Add Map Pin Picker Crosshair & Done Button to screen
        var pinSvg = window.sd3D('Travel%20and%20places/Round%20Pushpin.png');
        var ch = document.createElement('div'); ch.id = 'sdCenterCrosshair';
        ch.innerHTML = '<div style="background:#0f172a;color:#fff;padding:4px 10px;border-radius:12px;font-size:0.72rem;font-weight:700;margin-bottom:4px;white-space:nowrap;" id="sdCrossLabel">Move map to set pin</div><img src="' + pinSvg + '" width="42">';
        var chBtn = document.createElement('button'); chBtn.id = 'sdCrosshairDone'; chBtn.textContent = '✅ Confirm This Spot';
        document.body.appendChild(ch); document.body.appendChild(chBtn);

        // 2. Wrap Pickup & Drop Inputs with "📍 Map" Picker Buttons on the right
        var activeTargetInp = null;
        ['fsFrom', 'fsTo'].forEach(function(id, idx) {
            var inp = sh.querySelector('#' + id);
            if (!inp || inp.parentElement.classList.contains('sd-inp-wrap')) return;
            var wrap = document.createElement('div'); wrap.className = 'sd-inp-wrap';
            inp.parentNode.insertBefore(wrap, inp); wrap.appendChild(inp);
            var pb = document.createElement('button'); pb.className = 'sd-pin-pick-btn'; pb.type = 'button'; pb.textContent = '📍 Map';
            pb.onclick = function(e) {
                e.stopPropagation(); activeTargetInp = inp;
                document.getElementById('sdCrossLabel').textContent = idx === 0 ? 'Set Pickup Spot' : 'Set Drop-off Spot';
                ch.style.display = 'flex'; chBtn.style.display = 'block';
                snapTo(pBot, true); // Drop sheet down so full map is visible!
            };
            wrap.appendChild(pb);
        });

        // 3. Connect Working 🎯 Current Location + Center in Visible Top Map Area
        var mapObj = null, userMk = null;
        var mapEl = document.getElementById('sdMapCanvas') || document.getElementById('sdRealMap');
        if (mapEl && typeof L !== 'undefined') {
            mapEl.innerHTML = ''; if (mapEl._leaflet_id) mapEl._leaflet_id = null;
            mapObj = L.map(mapEl.id, { zoomControl: false, dragging: true, touchZoom: true }).setView([8.4981, 81.1818], 16);
            L.tileLayer(['https://a.', 'tile.openstreetmap.', 'org/', '{z}/{x}/{y}.png'].join(''), { maxZoom: 19 }).addTo(mapObj);
            var ic = L.divIcon({ className: '', html: '<div style="position:relative;width:54px;height:54px;"><div id="sdBeam" style="position:absolute;inset:0;border-radius:50%;background:conic-gradient(from -25deg at 50% 50%,rgba(37,99,235,0.5) 0deg,rgba(37,99,235,0.5) 50deg,transparent 52deg);transform-origin:50% 50%;"></div><div style="position:absolute;top:19px;left:19px;width:16px;height:16px;background:#2563eb;border:3px solid #fff;border-radius:50%;box-shadow:0 0 10px rgba(37,99,235,0.95);"></div></div>', iconSize: new Array(54, 54), iconAnchor: new Array(27, 27) });
            userMk = L.marker([8.4981, 81.1818], { icon: ic }).addTo(mapObj);
            window.sdCenterVisibleMap(mapObj, 8.4981, 81.1818, 16);
        }

        chBtn.onclick = function() {
            if (mapObj && activeTargetInp) {
                var c = mapObj.getCenter();
                activeTargetInp.value = c.lat.toFixed(5) + ', ' + c.lng.toFixed(5);
            }
            ch.style.display = 'none'; chBtn.style.display = 'none';
            snapTo(pMid, true);
        };

        var gpsBtn = sh.querySelector('#sdGpsBtn') || sh.querySelector('#sdFloatTarget');
        if (gpsBtn) gpsBtn.onclick = function(e) {
            e.stopPropagation(); gpsBtn.textContent = '⏳';
            navigator.geolocation.getCurrentPosition(function(p) {
                var la = p.coords.latitude, ln = p.coords.longitude;
                sh.querySelector('#fsFrom').value = la.toFixed(5) + ', ' + ln.toFixed(5);
                if (mapObj && userMk) { userMk.setLatLng([la, ln]); window.sdCenterVisibleMap(mapObj, la, ln, 17); }
                gpsBtn.textContent = '🎯';
            }, function() { alert('Please allow Location in browser/app!'); gpsBtn.textContent = '🎯'; });
        };

        // 4. Ultra-Smooth 120Hz Mobile Drag (Starts strictly at Middle Stage)
        var fullH = sh.offsetHeight || 420, pTop = 0, pMid = Math.round(fullH * 0.35), pBot = Math.max(220, fullH - 148);
        var curY = pMid, startY = 0, baseY = pMid, dragging = false, moved = false;
        function snapTo(y, anim) {
            curY = Math.max(pTop, Math.min(pBot, y));
            sh.style.transition = anim ? 'transform 0.24s cubic-bezier(0.2, 0.9, 0.3, 1)' : 'none';
            sh.style.transform = 'translate3d(0,' + curY + 'px,0)';
        }
        snapTo(pMid, false);

        sh.ontouchstart = function(e) { if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'BUTTON') return; dragging = true; moved = false; startY = e.touches.item(0).clientY; baseY = curY; sh.style.transition = 'none'; };
        sh.ontouchmove = function(e) { if (!dragging) return; var dy = e.touches.item(0).clientY - startY; if (Math.abs(dy) > 3) moved = true; if (moved) { e.preventDefault(); snapTo(baseY + dy, false); } };
        sh.ontouchend = function() { if (!dragging) return; dragging = false; if (moved) snapTo(curY < (pTop + pMid) / 2 ? pTop : (curY < (pMid + pBot) / 2 ? pMid : pBot), true); };
    }, 200);
})();
(function samedayRouteAndPinPickerPart1() {
    var st = document.createElement('style');
    st.textContent = `
        /* Unlock 100% Free Single-Finger Map Dragging (Pan) */
        #sdMapCanvas, #sdRealMap, .leaflet-container { touch-action: auto !important; pointer-events: auto !important; }

        /* Clean Map-Pin Icon Button inside Pickup/Dropoff Box (Screenshot 1 Style) */
        .sd-inp-wrap { position: relative; margin-bottom: 8px; }
        .sd-inp-wrap input { margin-bottom: 0 !important; padding-right: 44px !important; }
        .sd-pin-pick-btn {
            position: absolute; right: 6px; top: 50%; transform: translateY(-50%);
            width: 32px; height: 32px; border-radius: 8px; border: 1px solid #cbd5e1;
            background: #f1f5f9; display: flex; align-items: center; justify-content: center; cursor: pointer;
        }

        /* Screenshot 1: Full-Screen Route Picker Modal */
        #sdRouteModal { position: fixed; inset: 0; z-index: 100001; background: #ffffff; color: #0f172a; padding: 14px 16px; display: none; overflow-y: auto; }
        body:not(.light-mode) #sdRouteModal { background: #0b1120; color: #f8fafc; }
        .sd-route-box { border: 2px solid #16a34a; border-radius: 16px; padding: 8px 12px; display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
        .sd-route-dots { display: flex; flex-direction: column; align-items: center; gap: 2px; }
        .sd-dot-g { width: 12px; height: 12px; border-radius: 50%; border: 3px solid #16a34a; }
        .sd-dot-line { width: 2px; height: 22px; background: #16a34a; }
        .sd-dot-b { width: 12px; height: 12px; border-radius: 50%; border: 3px solid #0f172a; }
        body:not(.light-mode) .sd-dot-b { border-color: #f8fafc; }

        /* Screenshot 2: Center Pin & Bottom Confirm Spot Card */
        #sdCenterPinMarker { position: fixed; top: 38%; left: 50%; transform: translate(-50%, -100%); z-index: 35; display: none; pointer-events: none; }
        #sdConfirmSpotCard {
            position: fixed; bottom: 0; left: 0; right: 0; z-index: 40; background: #ffffff; color: #0f172a;
            border-top-left-radius: 24px; border-top-right-radius: 24px; padding: 18px 16px 22px;
            box-shadow: 0 -10px 30px rgba(0,0,0,0.28); max-width: 650px; margin: 0 auto; display: none;
        }
        body:not(.light-mode) #sdConfirmSpotCard { background: #121a2b; color: #f8fafc; }
    `;
    document.head.appendChild(st);
})();
(function samedayRouteAndPinPickerPart2() {
    var routeModal = document.createElement('div'); routeModal.id = 'sdRouteModal'; document.body.appendChild(routeModal);
    var pinImg = window.sd3D('Travel%20and%20places/Round%20Pushpin.png');

    setInterval(function() {
        var sh = document.getElementById('sdZeroLagSheet') || document.getElementById('sdFreshAndroidSheet');
        if (!sh || sh.dataset.routeUiDone) return;
        sh.dataset.routeUiDone = '1';

        // 1. Replace text "📍 Map" buttons with clean Map-Pin Icon only (Screenshot 1 Style)
        sh.querySelectorAll('.sd-pin-pick-btn').forEach(function(b, idx) {
            b.innerHTML = '<img src="' + pinImg + '" width="20" height="20">';
            b.onclick = function(e) { e.stopPropagation(); openMapPinSpot(idx === 0 ? 'pickup' : 'dropoff'); };
        });

        // 2. Build Screenshot 2: Center Pin + Live Street Address Confirm Card
        var cPin = document.createElement('div'); cPin.id = 'sdCenterPinMarker';
        cPin.innerHTML = '<div style="width:36px;height:36px;background:#0f172a;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(0,0,0,0.4);"><div style="width:12px;height:12px;background:#fff;border-radius:50%;"></div></div><div style="width:3px;height:14px;background:#0f172a;margin:0 auto;"></div>';
        var cCard = document.createElement('div'); cCard.id = 'sdConfirmSpotCard';
        cCard.innerHTML = '<h3 id="sdSpotTitle" style="font-size:1.2rem;font-weight:800;margin-bottom:4px;">Confirm dropoff spot</h3><p style="font-size:0.8rem;opacity:0.7;margin-bottom:12px;">Drag map or edit address to set spot</p><input id="sdSpotAddrInp" class="sd-fs-inp" value="Locating street address..."><button id="sdSpotConfirmBtn" style="width:100%;padding:13px;border-radius:24px;background:#16a34a;color:#fff;border:none;font-weight:800;font-size:1rem;cursor:pointer;">Confirm</button>';
        document.body.appendChild(cPin); document.body.appendChild(cCard);

        // 3. Re-initialize Map with 100% Unlocked Single-Finger Dragging (Pan) + Live Move Reverse-Geocoding
        var mapEl = document.getElementById('sdMapCanvas') || document.getElementById('sdRealMap');
        var liveMap = null, pickMode = 'dropoff';
        if (mapEl && typeof L !== 'undefined') {
            mapEl.innerHTML = ''; if (mapEl._leaflet_id) mapEl._leaflet_id = null;
            liveMap = L.map(mapEl.id, { zoomControl: false, dragging: true, touchZoom: true }).setView([8.4981, 81.1818], 16);
            L.tileLayer(['https://a.', 'tile.openstreetmap.', 'org/', '{z}/{x}/{y}.png'].join(''), { maxZoom: 19 }).addTo(liveMap);
            liveMap.dragging.enable();
            var uIc = L.divIcon({ className: '', html: '<div style="width:18px;height:18px;background:#2563eb;border:3px solid #fff;border-radius:50%;box-shadow:0 0 12px rgba(37,99,235,0.95);"></div>', iconSize: new Array(18, 18), iconAnchor: new Array(9, 9) });
            var uMk = L.marker([8.4981, 81.1818], { icon: uIc }).addTo(liveMap);
            setTimeout(function() { liveMap.invalidateSize(); liveMap.panBy(new Array(0, 110)); }, 100);

            liveMap.on('moveend', function() {
                if (cCard.style.display !== 'block') return;
                var c = liveMap.getCenter();
                document.getElementById('sdSpotAddrInp').value = c.lat.toFixed(5) + ', ' + c.lng.toFixed(5);
                fetch(['https://nominatim.', 'openstreetmap.', 'org/reverse?format=json&lat=', c.lat, '&lon=', c.lng].join(''))
                    .then(function(r) { return r.json(); })
                    .then(function(d) { if (d && d.display_name) document.getElementById('sdSpotAddrInp').value = d.display_name.split(',').slice(0, 2).join(', '); });
            });

            var gps = sh.querySelector('#sdGpsBtn') || sh.querySelector('#sdFloatTarget');
            if (gps) gps.onclick = function(e) {
                e.stopPropagation(); gps.textContent = '⏳';
                navigator.geolocation.getCurrentPosition(function(p) {
                    var la = p.coords.latitude, ln = p.coords.longitude;
                    sh.querySelector('#fsFrom').value = la.toFixed(5) + ', ' + ln.toFixed(5);
                    liveMap.setView([la, ln], 17); uMk.setLatLng([la, ln]);
                    setTimeout(function() { liveMap.panBy(new Array(0, 110)); }, 80);
                    gps.textContent = '🎯';
                });
            };
        }

        function openMapPinSpot(mode) {
            pickMode = mode;
            routeModal.style.display = 'none';
            sh.style.display = 'none';
            document.getElementById('sdSpotTitle').textContent = mode === 'pickup' ? 'Confirm pickup spot' : 'Confirm dropoff spot';
            cPin.style.display = 'block'; cCard.style.display = 'block';
            if (liveMap) liveMap.fire('moveend');
        }

        document.getElementById('sdSpotConfirmBtn').onclick = function() {
            var val = document.getElementById('sdSpotAddrInp').value;
            sh.querySelector(pickMode === 'pickup' ? '#fsFrom' : '#fsTo').value = val;
            cPin.style.display = 'none'; cCard.style.display = 'none';
            sh.style.display = 'block';
        };

        // 4. Open Screenshot 1 "Route" Screen when tapping Pickup or Dropoff input
        ['fsFrom', 'fsTo'].forEach(function(id) {
            var inp = sh.querySelector('#' + id);
            if (!inp) return;
            inp.readOnly = true;
            inp.onclick = function() {
                routeModal.style.display = 'block';
                routeModal.innerHTML = '<div style="max-width:600px;margin:0 auto;"><div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;"><button onclick="document.getElementById(\'sdRouteModal\').style.display=\'none\'" style="background:none;border:none;font-size:1.3rem;cursor:pointer;color:inherit;">✕</button><h3 style="font-size:1.15rem;font-weight:800;">Route</h3></div><div class="sd-route-box"><div class="sd-route-dots"><div class="sd-dot-g"></div><div class="sd-dot-line"></div><div class="sd-dot-b"></div></div><div style="flex:1;"><div style="position:relative;border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:6px;"><input id="rtFrom" style="width:100%;border:none;background:transparent;font-size:16px;outline:none;color:inherit;padding-right:34px;" placeholder="Pickup location" value="' + sh.querySelector('#fsFrom').value + '"><img src="' + pinImg + '" width="22" id="rtPin1" style="position:absolute;right:4px;top:2px;cursor:pointer;"></div><div style="position:relative;"><input id="rtTo" style="width:100%;border:none;background:transparent;font-size:16px;outline:none;color:inherit;padding-right:34px;" placeholder="Dropoff location" value="' + sh.querySelector('#fsTo').value + '"><img src="' + pinImg + '" width="22" id="rtPin2" style="position:absolute;right:4px;top:2px;cursor:pointer;"></div></div><button id="rtSwap" style="background:none;border:none;font-size:1.2rem;cursor:pointer;color:inherit;">⇅</button></div><div id="rtCurrLoc" style="display:flex;align-items:center;gap:10px;padding:12px 4px;border-bottom:1px solid #e2e8f0;color:#16a34a;font-weight:700;cursor:pointer;">🎯 Choose current location</div><div id="rtList"></div></div>';
                document.getElementById('rtPin1').onclick = function() { openMapPinSpot('pickup'); };
                document.getElementById('rtPin2').onclick = function() { openMapPinSpot('dropoff'); };
                document.getElementById('rtSwap').onclick = function() { var a = document.getElementById('rtFrom'), b = document.getElementById('rtTo'), t = a.value; a.value = b.value; b.value = t; };
                document.getElementById('rtCurrLoc').onclick = function() { navigator.geolocation.getCurrentPosition(function(p) { sh.querySelector('#fsFrom').value = p.coords.latitude.toFixed(5) + ', ' + p.coords.longitude.toFixed(5); routeModal.style.display = 'none'; }); };
                [['Kinniya Base Hospital', 'Main Road, Kinniya • 2.5 km'], ['Kinniya Bridge Viewpoint', 'Ferry Road, Kinniya • 3.8 km'], ['Kachchakoditheevu Junction', 'Kinniya • 4.5 km'], ['Trincomalee Town Bus Stand', 'Central Road • 18.5 km']].forEach(function(pl) {
                    var row = document.createElement('div'); row.style.cssText = 'padding:12px 4px;border-bottom:1px solid rgba(148,163,184,0.25);cursor:pointer;';
                    row.innerHTML = '<strong>🕒 ' + pl.at(0) + '</strong><br><span style="font-size:0.78rem;opacity:0.7;">' + pl.at(1) + '</span>';
                    row.onclick = function() { sh.querySelector('#fsTo').value = pl.at(0); routeModal.style.display = 'none'; };
                    document.getElementById('rtList').appendChild(row);
                });
            };
        });
    }, 250);
})();
(function samedayUltimateCleanPart1() {
    // 1. Instantly remove any stray pins/cards stuck on Home screen!
    ['sdConfirmSpotCard', 'sdCenterPinMarker', 'sdCenterCrosshair', 'sdCrosshairDone', 'sdRouteModal'].forEach(function(id) {
        var el = document.getElementById(id); if (el) el.remove();
    });

    // 2. Unbreakable 4K 3D Glossy Map-Pin SVG (Never breaks or shows broken image icon!)
    window.sdPin4K = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://w3.org" viewBox="0 0 64 64"><defs><radialGradient id="g" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#ff8a80"/><stop offset="55%" stop-color="#ef4444"/><stop offset="100%" stop-color="#991b1b"/></radialGradient></defs><ellipse cx="32" cy="58" rx="12" ry="4" fill="rgba(0,0,0,0.28)"/><path d="M32 6C20.4 6 11 15.4 11 27c0 14.5 21 30 21 30s21-15.5 21-30C53 15.4 43.6 6 32 6z" fill="url(#g)"/><circle cx="32" cy="26" r="8" fill="#ffffff"/></svg>');

    var st = document.createElement('style');
    st.textContent = '#sdMapCanvas,#sdRealMap,.leaflet-container{touch-action:auto!important;pointer-events:auto!important;cursor:grab!important}.sd-pin-pick-btn{position:absolute;right:6px;top:50%;transform:translateY(-50%);width:34px;height:34px;border-radius:10px;border:1px solid #cbd5e1;background:#ffffff;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,0.08)}';
    document.head.appendChild(st);
})();
(function samedayUltimateCleanPart2() {
    setInterval(function() {
        var ov = document.getElementById('sdFullScreenOverlay');
        var sh = document.getElementById('sdZeroLagSheet') || document.getElementById('sdFreshAndroidSheet');
        if (!ov || !sh || sh.dataset.v15Final) return;
        sh.dataset.v15Final = '1';

        var isDark = !document.body.classList.contains('light-mode');
        var cardBg = isDark ? '#121a2b' : '#ffffff', cardTxt = isDark ? '#f8fafc' : '#0f172a';

        // 1. Mount Center Pin, Confirm Card & Route Modal INSIDE ov (Never leaks onto Home Page!)
        var cPin = document.createElement('div');
        cPin.style.cssText = 'position:fixed;top:38%;left:50%;transform:translate(-50%,-100%);z-index:35;display:none;pointer-events:none;';
        cPin.innerHTML = '<img src="' + window.sdPin4K + '" width="48" height="48">';
        ov.appendChild(cPin);

        var cCard = document.createElement('div');
        cCard.style.cssText = 'position:fixed;bottom:0;left:0;right:0;z-index:40;background:' + cardBg + ';color:' + cardTxt + ';border-top-left-radius:24px;border-top-right-radius:24px;padding:18px 16px 24px;box-shadow:0 -10px 30px rgba(0,0,0,0.3);max-width:650px;margin:0 auto;display:none;';
        cCard.innerHTML = '<h3 id="sdSpotHdr" style="font-size:1.15rem;font-weight:800;margin-bottom:4px;">Confirm dropoff spot</h3><p style="font-size:0.8rem;opacity:0.7;margin-bottom:10px;">Drag map or edit address to set spot</p><input id="sdSpotTxt" class="sd-fs-inp" value="8.49810, 81.18180"><button id="sdSpotOk" style="width:100%;padding:13px;border-radius:22px;background:#16a34a;color:#fff;border:none;font-weight:800;font-size:1rem;cursor:pointer;">Confirm</button>';
        ov.appendChild(cCard);

        var rMod = document.createElement('div');
        rMod.style.cssText = 'position:fixed;inset:0;z-index:50;background:' + cardBg + ';color:' + cardTxt + ';padding:16px;display:none;overflow-y:auto;';
        ov.appendChild(rMod);

        // 2. Unlock 100% Free Single-Finger Map Dragging + Live Street Address Reverse-Geocoding
        var mapBox = document.getElementById('sdMapCanvas') || document.getElementById('sdRealMap');
        var m = null, mode = 'dropoff';
        if (mapBox && typeof L !== 'undefined') {
            mapBox.innerHTML = ''; if (mapBox._leaflet_id) mapBox._leaflet_id = null;
            m = L.map(mapBox.id, { zoomControl: false, dragging: true, touchZoom: true, scrollWheelZoom: true }).setView([8.4981, 81.1818], 16);
            L.tileLayer('https://openstreetmap.org{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(m);
            m.dragging.enable();
            setTimeout(function() { m.invalidateSize(); m.panBy(new Array(0, 110)); }, 120);
            m.on('moveend', function() {
                if (cCard.style.display !== 'block') return;
                var c = m.getCenter();
                cCard.querySelector('#sdSpotTxt').value = c.lat.toFixed(5) + ', ' + c.lng.toFixed(5);
                fetch('https://openstreetmap.org' + c.lat + '&lon=' + c.lng).then(function(r) { return r.json(); }).then(function(d) { if (d && d.display_name) cCard.querySelector('#sdSpotTxt').value = d.display_name.split(',').slice(0, 2).join(', '); });
            });
        }

        function openPinMode(which) {
            mode = which; rMod.style.display = 'none'; sh.style.display = 'none';
            cCard.querySelector('#sdSpotHdr').textContent = which === 'pickup' ? 'Confirm pickup spot' : 'Confirm dropoff spot';
            cPin.style.display = 'block'; cCard.style.display = 'block';
            if (m) { m.invalidateSize(); m.fire('moveend'); }
        }
        cCard.querySelector('#sdSpotOk').onclick = function() {
            sh.querySelector(mode === 'pickup' ? '#fsFrom' : '#fsTo').value = cCard.querySelector('#sdSpotTxt').value;
            cPin.style.display = 'none'; cCard.style.display = 'none'; sh.style.display = 'block';
        };

        // 3. Unbreakable 4K 3D Pin Icon inside Pickup & Dropoff Boxes + Bolt-Style Route Screen
        sh.querySelectorAll('.sd-pin-pick-btn').forEach(function(btn, idx) {
            btn.innerHTML = '<img src="' + window.sdPin4K + '" width="22" height="22">';
            btn.onclick = function(e) { e.stopPropagation(); openPinMode(idx === 0 ? 'pickup' : 'dropoff'); };
        });

        ['fsFrom', 'fsTo'].forEach(function(id) {
            var inp = sh.querySelector('#' + id);
            if (!inp) return;
            inp.onclick = function() {
                rMod.style.display = 'block';
                rMod.innerHTML = '<div style="max-width:600px;margin:0 auto;"><div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;"><button id="rClose" style="background:none;border:none;font-size:1.3rem;cursor:pointer;color:inherit;">✕</button><h3 style="font-size:1.15rem;font-weight:800;">Route</h3></div><div class="sd-route-box"><div class="sd-route-dots"><div class="sd-dot-g"></div><div class="sd-dot-line"></div><div class="sd-dot-b"></div></div><div style="flex:1;"><div style="position:relative;border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:6px;"><input id="rtF" style="width:100%;border:none;background:transparent;font-size:16px;outline:none;color:inherit;padding-right:34px;" placeholder="Pickup location" value="' + sh.querySelector('#fsFrom').value + '"><img src="' + window.sdPin4K + '" width="22" id="rtP1" style="position:absolute;right:4px;top:2px;cursor:pointer;"></div><div style="position:relative;"><input id="rtT" style="width:100%;border:none;background:transparent;font-size:16px;outline:none;color:inherit;padding-right:34px;" placeholder="Dropoff location" value="' + sh.querySelector('#fsTo').value + '"><img src="' + window.sdPin4K + '" width="22" id="rtP2" style="position:absolute;right:4px;top:2px;cursor:pointer;"></div></div></div><div id="rtGps" style="padding:12px 4px;border-bottom:1px solid #e2e8f0;color:#16a34a;font-weight:700;cursor:pointer;">🎯 Choose current location</div><div id="rtPlaces"></div></div>';
                rMod.querySelector('#rClose').onclick = function() { rMod.style.display = 'none'; };
                rMod.querySelector('#rtP1').onclick = function() { openPinMode('pickup'); };
                rMod.querySelector('#rtP2').onclick = function() { openPinMode('dropoff'); };
                rMod.querySelector('#rtGps').onclick = function() { navigator.geolocation.getCurrentPosition(function(p) { sh.querySelector('#fsFrom').value = p.coords.latitude.toFixed(5) + ', ' + p.coords.longitude.toFixed(5); rMod.style.display = 'none'; }); };
                ['Kinniya Base Hospital', 'Kinniya Bridge', 'Trincomalee Town'].forEach(function(pl) {
                    var row = document.createElement('div'); row.style.cssText = 'padding:12px 4px;border-bottom:1px solid rgba(148,163,184,0.25);cursor:pointer;font-weight:700;';
                    row.textContent = '🕒 ' + pl;
                    row.onclick = function() { sh.querySelector('#fsTo').value = pl; rMod.style.display = 'none'; };
                    rMod.querySelector('#rtPlaces').appendChild(row);
                });
            };
        });
    }, 250);
})();
(function finalHomeCleanAndTrueMapPanFix() {
    // 1. Force-remove & CSS-block ANY stray Confirm Card or Pin on Home screen forever!
    var st = document.createElement('style');
    st.textContent = 'body:not(.sd-in-ride) #sdConfirmSpotCard, body:not(.sd-in-ride) #sdCenterPinMarker, body:not(.sd-in-ride) #sdCenterCrosshair, body:not(.sd-in-ride) #sdCrosshairDone { display: none !important; } #sdMapCanvas, #sdRealMap, .leaflet-container { touch-action: none !important; pointer-events: auto !important; cursor: grab !important; }';
    document.head.appendChild(st);

    setInterval(function() {
        var ov = document.getElementById('sdFullScreenOverlay');
        var isOpen = ov && ov.style.display === 'block';
        document.body.classList.toggle('sd-in-ride', !!isOpen);
        if (!isOpen) {
            document.querySelectorAll('h3').forEach(function(h) {
                if (h.textContent.indexOf('Confirm pickup') !== -1 || h.textContent.indexOf('Confirm dropoff') !== -1) {
                    if (h.parentElement) h.parentElement.style.display = 'none';
                }
            });
            document.querySelectorAll('div').forEach(function(d) {
                if (d.textContent === 'Move map to set pin' && d.parentElement) d.parentElement.style.display = 'none';
            });
            return;
        }

        // 2. Unlock Single-Finger Map Dragging (Pan) inside SameDay Rides
        var mapEl = document.getElementById('sdMapCanvas') || document.getElementById('sdRealMap');
        if (mapEl && typeof L !== 'undefined' && !mapEl.dataset.panFixed) {
            mapEl.dataset.panFixed = '1';
            mapEl.innerHTML = ''; if (mapEl._leaflet_id) mapEl._leaflet_id = null;
            var m = L.map(mapEl.id, { zoomControl: false, dragging: true, touchZoom: true, tap: true }).setView([8.4981, 81.1818], 16);
            var u1 = 'https://a.', u2 = 'tile.openstreetmap.', u3 = 'org/{z}/{x}/{y}.png';
            L.tileLayer(u1 + u2 + u3, { maxZoom: 19 }).addTo(m);
            m.dragging.enable();
            setTimeout(function() { m.invalidateSize(); m.panBy(new Array(0, 110)); }, 150);
            window.sdActiveLeafletMap = m;
        }
    }, 200);
})();
(function fixSubPagesNavigationAndBookAheadIcon() {
    // 1. Fix broken Book Ahead icon with unbreakable 3D Calendar SVG
    var calSvg = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://w3.org" viewBox="0 0 64 64"><rect x="8" y="14" width="48" height="42" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><path d="M8 24c0-5.5 4.5-10 10-10h28c5.5 0 10 4.5 10 10v4H8v-4z" fill="#ef4444"/><circle cx="22" cy="14" r="3" fill="#475569"/><circle cx="42" cy="14" r="3" fill="#475569"/><text x="32" y="47" font-family="sans-serif" font-size="18" font-weight="bold" fill="#0f172a" text-anchor="middle">24</text></svg>');

    setInterval(function() {
        document.querySelectorAll('.sd-bot-3 img').forEach(function(img) {
            if (img.src.indexOf('Calendar') !== -1 || img.naturalWidth === 0) img.src = calSvg;
        });

        // 2. Keep "Choose your service" cards ONLY on Home tab — restore real pages for Partner/AI/Shop/Services!
        var isHome = document.getElementById('nav-home') && document.getElementById('nav-home').classList.contains('active');
        var box = document.querySelector('.app-box');
        if (box && !isHome && box.innerHTML.indexOf('Choose your service') !== -1) {
            // Trigger app.js to re-render the real sub-page content immediately
            var activeNav = document.querySelector('.nav-item.active');
            if (activeNav && typeof renderPage === 'function') {
                renderPage(activeNav.id.replace('nav-', ''));
            }
        }
    }, 200);
})();
