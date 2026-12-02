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
(function step1FixSubPagesAndBookAheadIcon() {
    var calSvg = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://w3.org" viewBox="0 0 64 64"><rect x="8" y="14" width="48" height="42" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><path d="M8 24c0-5.5 4.5-10 10-10h28c5.5 0 10 4.5 10 10v4H8v-4z" fill="#ef4444"/><circle cx="22" cy="14" r="3" fill="#475569"/><circle cx="42" cy="14" r="3" fill="#475569"/><text x="32" y="47" font-family="sans-serif" font-size="18" font-weight="bold" fill="#0f172a" text-anchor="middle">24</text></svg>');

    // Save the real sub-page renderer before home cards overwrite .app-box
    document.addEventListener('click', function(e) {
        var nav = e.target.closest('.nav-item');
        if (!nav || nav.id === 'nav-home') return;
        setTimeout(function() {
            var box = document.querySelector('.app-box');
            if (box && box.dataset.big4kNeon) delete box.dataset.big4kNeon;
            if (box && box.dataset.v8Cards) delete box.dataset.v8Cards;
        }, 30);
    }, true);

    setInterval(function() {
        document.querySelectorAll('.sd-bot-3 img').forEach(function(img) {
            if (img.src.indexOf('Calendar') !== -1 || img.naturalWidth === 0) img.src = calSvg;
        });
    }, 300);
})();
(function trueSubPageSwitcherFix() {
    var origRender = window.renderPage;
    var lastSubHtml = '';

    // Capture original sub-page HTML whenever app.js renders a non-home tab
    if (typeof origRender === 'function') {
        window.renderPage = function(pageId) {
            origRender(pageId);
            var box = document.querySelector('.app-box');
            if (box && pageId !== 'home' && box.innerHTML.indexOf('Choose your service') === -1) {
                lastSubHtml = box.innerHTML;
            }
        };
    }

    setInterval(function() {
        var box = document.querySelector('.app-box');
        if (!box) return;
        var activeNav = document.querySelector('.nav-item.active');
        var isHome = !activeNav || activeNav.id === 'nav-home';

        if (!isHome) {
            if (box.innerHTML.indexOf('Choose your service') !== -1) {
                var pageName = activeNav.id.replace('nav-', '');
                if (typeof origRender === 'function') origRender(pageName);
                if (lastSubHtml && box.innerHTML.indexOf('Choose your service') !== -1) {
                    box.innerHTML = lastSubHtml;
                }
            }
        } else if (box.innerHTML.indexOf('Choose your service') === -1 && box.dataset.v8Cards) {
            delete box.dataset.v8Cards;
            delete box.dataset.big4kNeon;
        }
    }, 150);
})();
(function zeroErrorSubPageLockAndCalFix() {
    var calSvg = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://w3.org" viewBox="0 0 64 64"><rect x="8" y="14" width="48" height="42" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><path d="M8 24c0-5.5 4.5-10 10-10h28c5.5 0 10 4.5 10 10v4H8v-4z" fill="#ef4444"/><circle cx="22" cy="14" r="3" fill="#475569"/><circle cx="42" cy="14" r="3" fill="#475569"/><text x="32" y="47" font-family="sans-serif" font-size="18" font-weight="bold" fill="#0f172a" text-anchor="middle">24</text></svg>');

    document.addEventListener('click', function(e) {
        var nav = e.target.closest('.nav-item');
        if (!nav) return;
        if (nav.id !== 'nav-home') {
            setTimeout(function() {
                var box = document.querySelector('.app-box');
                if (box) {
                    box.dataset.v8Cards = '1';
                    box.dataset.big4kNeon = '1';
                    box.dataset.bigCardsDone = '1';
                    box.dataset.cleanHome = '1';
                }
            }, 15);
        }
    });

    setInterval(function() {
        document.querySelectorAll('.sd-bot-3 img').forEach(function(img) {
            if (img.src.indexOf('Calendar') !== -1 || img.naturalWidth === 0) img.src = calSvg;
        });
    }, 300);
})();
(function restoreAllNavPagesCleanly() {
    var homeSaved = '';
    var subViews = {
        'nav-partner': '<h3 style="margin-bottom:8px;">🤝 Partner & Driver Registration</h3><p style="font-size:0.82rem;opacity:0.8;margin-bottom:12px;">Keep 100% of every fare. Register your Tuk-Tuk, Bike, Car, Van, Lorry, or Shop today.</p><input id="ptN" class="sd-fs-inp" placeholder="Full Name"><input id="ptP" class="sd-fs-inp" placeholder="Mobile Number (+94 7X XXX XXXX)"><select id="ptT" class="sd-fs-inp"><option>🛺 Tuk-Tuk / Auto Driver</option><option>🏍️ Delivery Rider</option><option>🚗 Car / Van Driver</option><option>🚚 Mini Lorry Owner</option><option>🍔 Restaurant / Shop Partner</option></select><input id="ptV" class="sd-fs-inp" placeholder="Vehicle Number / Shop Name"><button onclick="window.sdGoWA(\'Partner Sign-Up: \' + document.getElementById(\'ptN\').value + \' | \' + document.getElementById(\'ptP\').value + \' | \' + document.getElementById(\'ptT\').value)" style="width:100%;padding:12px;border-radius:12px;background:#16a34a;color:#fff;border:none;font-weight:700;cursor:pointer;">Submit Partner Application</button>',
        'nav-ai': '<h3 style="margin-bottom:8px;">🤖 SameDay AI Assistant</h3><p style="font-size:0.82rem;opacity:0.8;margin-bottom:10px;">Ask anything about Kinniya rides, island-wide parcel rates, or food delivery.</p><div id="aiOut" style="padding:12px;border-radius:12px;background:rgba(37,99,235,0.1);margin-bottom:10px;font-size:0.85rem;">👋 Vanakkam! Where would you like to go or send a parcel today?</div><input id="aiQ" class="sd-fs-inp" placeholder="Type your question (e.g. Tuk-Tuk fare to Trinco?)"><button onclick="document.getElementById(\'aiOut\').textContent=\'✅ Estimated Tuk-Tuk fare from Kinniya to Trincomalee is ~LKR 1,800 (18.5 km). Tap Same-Day Rides to book!\'" style="width:100%;padding:11px;border-radius:12px;background:#2563eb;color:#fff;border:none;font-weight:700;cursor:pointer;">Ask SameDay AI</button>',
        'nav-shop': '<h3 style="margin-bottom:8px;">🛍️ SameDay Online Mall</h3><p style="font-size:0.82rem;opacity:0.8;margin-bottom:12px;">Same-day delivery in Kinniya & island-wide Cash on Delivery.</p><button onclick="window.openServiceFullScreen(\'courier\')" style="width:100%;padding:12px;border-radius:12px;background:#ea580c;color:#fff;border:none;font-weight:700;cursor:pointer;">Order Custom Item / Shop Delivery</button>',
        'nav-faq': '<h3 style="margin-bottom:8px;">🛡️ Safety & 24/7 Support</h3><p style="font-size:0.84rem;line-height:1.6;">• <strong>Verified Partners:</strong> Every driver & rider is NIC and license verified.<br>• <strong>Live GPS Tracking:</strong> Share your ride status anytime.<br>• <strong>Same-Day COD:</strong> Fast merchant payouts.</p>'
    };

    document.addEventListener('click', function(e) {
        var nav = e.target.closest('.nav-item');
        if (!nav) return;
        var box = document.querySelector('.app-box');
        if (!box) return;
        if (box.innerHTML.indexOf('Choose your service') !== -1) homeSaved = box.innerHTML;

        if (nav.id === 'nav-home' || nav.id === 'nav-services') {
            if (homeSaved) box.innerHTML = homeSaved;
        } else if (subViews[nav.id]) {
            box.innerHTML = subViews[nav.id];
        }
    });
})();
(function letOriginalSubPagesShineForever() {
    var origNav = window.switchNav || window.navTo;
    document.addEventListener('click', function(e) {
        var nav = e.target.closest('.nav-item');
        if (!nav) return;
        var box = document.querySelector('.app-box');
        if (!box) return;
        if (nav.id !== 'nav-home') {
            // Clear our home cards so app.js renders the REAL Partner / AI / Shop / Safety page cleanly!
            box.innerHTML = '';
            delete box.dataset.v8Cards;
            delete box.dataset.big4kNeon;
            delete box.dataset.bigCardsDone;
            delete box.dataset.cleanHome;
        }
    }, true);
})();
(function stopAllLoopsAndFixSubPagesForever() {
    // 1. Stop every old background loop so nothing overwrites SameDay AI or Partner/Drive!
    var maxId = window.setInterval(function(){}, 9999);
    for (var i = 1; i <= maxId; i++) window.clearInterval(i);

    // 2. Only show Home service cards when #htab-ride (Home tab bar) exists inside .app-box
    setInterval(function() {
        var box = document.querySelector('.app-box');
        if (!box) return;
        if (box.querySelector('#htab-ride')) {
            var t2 = [{ id: 'ride', title: 'Same-Day Rides', sub: '2 min away • Live GPS', img: window.sd3D('Travel%20and%20places/Auto%20Rickshaw.png') }, { id: 'food', title: 'Order Foods', sub: 'To your doorstep', img: window.sd3D('Food/Hamburger.png') }];
            var b3 = [{ id: 'courier', title: 'Send Parcels', sub: 'Same-Day Courier', img: window.sd3D('Objects/Package.png') }, { id: 'rental', title: 'Self-Drive', sub: 'Rentals', img: window.sd3D('Travel%20and%20places/Automobile.png') }, { id: 'ahead', title: 'Book Ahead', sub: 'Airport & Events', img: window.sd3D('Travel%20and%20places/Airplane.png') }];
            var tr = window.sd3D('Travel%20and%20places/Delivery%20Truck.png');
            box.innerHTML = '<div style="background:rgba(59,130,246,0.12);border-radius:12px;padding:8px 12px;margin-bottom:10px;display:flex;justify-content:space-between;font-size:0.78rem;"><span>🏷️ <strong>20% off</strong> 1st Same-Day Ride!</span><span style="color:#2563eb;font-weight:700;">Kinniya Launch</span></div><h3 style="margin-bottom:10px;font-size:1.1rem;">Choose your service.</h3><div class="sd-top-2">' + t2.map(function(x) { return '<div class="sd-adv-card" onclick="window.openServiceFullScreen(\'' + x.id + '\')"><img src="' + x.img + '"><strong>' + x.title + '</strong><span style="font-size:0.7rem;color:#16a34a;font-weight:700;">' + x.sub + '</span></div>'; }).join('') + '</div><div class="sd-bot-3">' + b3.map(function(x) { return '<div class="sd-adv-card" onclick="window.openServiceFullScreen(\'' + x.id + '\')"><img src="' + x.img + '"><strong>' + x.title + '</strong><span style="font-size:0.7rem;color:#16a34a;font-weight:700;">' + x.sub + '</span></div>'; }).join('') + '</div><div onclick="window.openServiceFullScreen(\'truck\')" class="sd-adv-card" style="margin-top:8px;display:flex;align-items:center;justify-content:center;gap:10px;padding:10px;"><img src="' + tr + '" style="width:38px;height:38px;margin:0;"><div><strong>Mini Lorry & Heavy Cargo</strong><span style="display:block;font-size:0.7rem;color:#16a34a;font-weight:700;">Island-wide goods transport</span></div></div>';
        }
    }, 120);
})();
(function unifiedRestore3DIconsThemeAndLang() {
    var st = document.createElement('style');
    st.textContent = 'body.light-mode .info-card h3, body.light-mode .prod-card h4 { color: #ea580c !important; }';
    document.head.appendChild(st);

    var c = 'https://raw.githubusercontent.' + 'com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/';
    var subIcons = {
        'Instant Ride': c + 'Travel%20and%20places/Auto%20Rickshaw.png',
        'Parcel & COD': c + 'Objects/Package.png',
        'Mini Lorry': c + 'Travel%20and%20places/Delivery%20Truck.png',
        'SameDay Eats': c + 'Food/Hamburger.png',
        'Self-Drive': c + 'Travel%20and%20places/Automobile.png',
        'Book Ahead': c + 'Travel%20and%20places/Airplane.png',
        'Smart Watch': c + 'Objects/Watch.png',
        'Wireless': c + 'Objects/Headphone.png',
        'Eid & Party': c + 'Objects/Dress.png',
        'Men Sports': c + 'Objects/Running%20Shoe.png',
        'Mini UPS': c + 'Objects/Battery.png',
        'Family Gift': c + 'Activities/Wrapped%20Gift.png'
    };

    setInterval(function() {
        // 1. Restore Light / Dark Mode Toggle Button in Navbar
        var nb = document.querySelector('.nav-btns');
        if (nb && !document.getElementById('sdUnifiedThemeBtn')) {
            var b = document.createElement('button'); b.id = 'sdUnifiedThemeBtn';
            b.style.cssText = 'padding:5px 11px;border-radius:16px;font-size:0.75rem;font-weight:700;cursor:pointer;background:#ff914d;color:#fff;border:none;white-space:nowrap;';
            b.textContent = document.body.classList.contains('light-mode') ? '🌙 Dark' : '☀️ Light';
            b.onclick = function() { document.body.classList.toggle('light-mode'); var x = document.body.classList.contains('light-mode'); localStorage.setItem('sd_theme', x ? 'light' : 'dark'); b.textContent = x ? '🌙 Dark' : '☀️ Light'; };
            nb.prepend(b);
        }

        // 2. Restore Zero-Blink Hero Subtitle on Home
        var h1 = document.querySelector('.hero-left h1');
        if (h1 && !document.getElementById('sdStaticHeroSub')) {
            var sub = document.createElement('div'); sub.id = 'sdStaticHeroSub';
            sub.style.cssText = 'display:block;font-size:0.95rem;margin-bottom:16px;line-height:1.55;';
            sub.textContent = 'Sri Lanka’s Fastest Everyday Super App • Book Same-Day Rides, order hot food to your doorstep, send island-wide COD parcels, or hire mini lorries — all in one app!';
            h1.insertAdjacentElement('afterend', sub);
        }

        // 3. Inject 4K 3D Icons onto All Services & SameDay Shop Cards
        document.querySelectorAll('.info-card, .prod-card').forEach(function(card) {
            if (card.dataset.has3d) return;
            var txt = card.textContent;
            for (var key in subIcons) {
                if (txt.indexOf(key) !== -1) {
                    card.dataset.has3d = '1';
                    var img = document.createElement('img');
                    img.src = subIcons[key];
                    img.style.cssText = 'width:56px;height:56px;object-fit:contain;margin-bottom:8px;display:block;';
                    card.prepend(img);
                    break;
                }
            }
        });

        // 4. Sync Language Selector with Dictionary
        var sel = document.getElementById('langSelectBox') || document.querySelector('.nav-btns select');
        if (sel && !sel.dataset.unifiedLang) {
            sel.dataset.unifiedLang = '1';
            sel.onchange = function() {
                window.SD_LANG = sel.value;
                if (typeof window.runSDUpgrade === 'function') window.runSDUpgrade();
            };
        }
    }, 250);
})();
(function samedayFullSiteTranslatorPart1() {
    // 1. Unbreakable 4K 3D Smart Watch SVG Icon
    var watch3D = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://w3.org" viewBox="0 0 64 64"><rect x="22" y="4" width="20" height="56" rx="6" fill="#334155"/><rect x="14" y="14" width="36" height="36" rx="10" fill="#0f172a" stroke="#94a3b8" stroke-width="2.5"/><rect x="18" y="18" width="28" height="28" rx="7" fill="#1e293b"/><circle cx="32" cy="32" r="9" fill="none" stroke="#22c55e" stroke-width="3"/><path d="M32 27v5l3 3" stroke="#ff914d" stroke-width="2.5" stroke-linecap="round"/></svg>');

    setInterval(function() {
        document.querySelectorAll('.prod-card').forEach(function(card) {
            if (card.textContent.indexOf('Smart Watch') !== -1 && !card.dataset.watchFixed) {
                card.dataset.watchFixed = '1';
                var oldImg = card.querySelector('img');
                if (oldImg) oldImg.src = watch3D;
                else { var im = document.createElement('img'); im.src = watch3D; im.style.cssText = 'width:56px;height:56px;margin-bottom:8px;display:block;'; card.prepend(im); }
            }
        });
    }, 300);

    // 2. Complete Site-Wide Dictionary (English -> Tamil & Sinhala)
    window.SD_FULL_TRANS = {
        ta: {
            "Home": "முகப்பு", "All Services": "அனைத்து சேவைகள்", "SameDay Shop": "SameDay ஷாப்", "SameDay AI": "SameDay AI", "Partner / Drive": "பார்ட்னர் / டிரைவர்", "Safety & FAQ": "பாதுகாப்பு & FAQ",
            "Live in Kinniya • Expanding Island-wide": "கிண்ணியாவில் நேரலை • இலங்கை முழுவதும் விரிவாக்கம்",
            "Sri Lanka’s All-in-One Super App.": "இலங்கையின் ஆல்-இன்-ஒன் சூப்பர் ஆப்.",
            "Sri Lanka’s Fastest Everyday Super App • Book Same-Day Rides, order hot food to your doorstep, send island-wide COD parcels, or hire mini lorries — all in one app!": "இலங்கையின் அதிவேக சூப்பர் ஆப் • உடனடி சவாரி, வீட்டு வாசலுக்கு சூடான உணவு, இலங்கை முழுவதும் COD பார்சல் மற்றும் மினி லாரி — அனைத்தும் ஒரே ஆப்பில்!",
            "Explore SameDay Online Mall": "SameDay ஆன்லைன் ஷாப்பிங் செல்லவும்",
            "Everyday Services": "தினசரி சேவைகள்", "Driver Commission": "டிரைவர் கமிஷன்", "COD Settlement": "பணம் பட்டுவாடா",
            "Choose your service.": "உங்கள் சேவையைத் தேர்ந்தெடுக்கவும்.",
            "Same-Day Rides": "Same-Day சவாரிகள்", "2 min away • Live GPS": "2 நிமிடத்தில் • நேரடி GPS",
            "Order Foods": "உணவு ஆர்டர்", "To your doorstep": "உங்கள் வீட்டு வாசலுக்கு",
            "Send Parcels": "பார்சல் அனுப்புக", "Same-Day Courier": "அதே நாள் கூரியர்",
            "Self-Drive": "சுய ஓட்டுநர்", "Rentals": "வாடகை கார்",
            "Book Ahead": "முன்பதிவு", "Airport & Events": "விமான நிலையம் & நிகழ்வுகள்",
            "Mini Lorry & Heavy Cargo": "மினி லாரி & கனரக சரக்கு", "Island-wide goods transport": "இலங்கை முழுவதும் சரக்கு போக்குவரத்து",
            "Six everyday services, one super app.": "ஆறு தினசரி சேவைகள், ஒரே சூப்பர் ஆப்.",
            "Book Any Service Now": "இப்போதே சேவையை முன்பதிவு செய்க",
            "Flash Deals & Same-Day Delivery in Sri Lanka.": "இலங்கையில் அதிரடி சலுகைகள் & அதே நாள் டெலிவரி.",
            "Buy Now (Same-Day COD)": "இப்போதே வாங்குக (COD)"
        },
        si: {
            "Home": "මුල් පිටුව", "All Services": "සියලුම සේවාවන්", "SameDay Shop": "SameDay සාප්පුව", "SameDay AI": "SameDay AI", "Partner / Drive": "රියදුරු / හවුල්කරු", "Safety & FAQ": "ආරක්ෂාව & FAQ",
            "Live in Kinniya • Expanding Island-wide": "කින්නියා හි සජීවීව • දිවයින පුරා ව්‍යාප්ත වේ",
            "Sri Lanka’s All-in-One Super App.": "ශ්‍රී ලංකාවේ සියල්ල එකම සුපිරි ඇප් එක.",
            "Sri Lanka’s Fastest Everyday Super App • Book Same-Day Rides, order hot food to your doorstep, send island-wide COD parcels, or hire mini lorries — all in one app!": "ශ්‍රී ලංකාවේ වේගවත්ම සුපිරි ඇප් එක • ගමන් බිමන්, නිවසටම ආහාර, පාර්සල් සහ ලොරි සේවා — සියල්ල එකම ඇප් එකකින්!",
            "Explore SameDay Online Mall": "SameDay ඔන්ලයින් සාප්පුවට පිවිසෙන්න",
            "Everyday Services": "දෛනික සේවාවන්", "Driver Commission": "රියදුරු කොමිස්", "COD Settlement": "මුදල් ගෙවීම",
            "Choose your service.": "ඔබේ සේවාව තෝරන්න.",
            "Same-Day Rides": "Same-Day ගමන්", "2 min away • Live GPS": "විනාඩි 2 කින් • සජීවී GPS",
            "Order Foods": "ආහාර ඇණවුම්", "To your doorstep": "ඔබේ නිවසටම",
            "Send Parcels": "පාර්සල් යවන්න", "Same-Day Courier": "එදිනම කුරියර්",
            "Self-Drive": "කාර් කුලියට", "Rentals": "වාහන කුලියට",
            "Book Ahead": "කලින් වෙන්කරන්න", "Airport & Events": "ගුවන් තොටුපළ සහ උත්සව",
            "Mini Lorry & Heavy Cargo": "මිනි ලොරි සහ භාණ්ඩ ප්‍රවාහනය", "Island-wide goods transport": "දිවයින පුරා භාණ්ඩ ප්‍රවාහනය",
            "Six everyday services, one super app.": "දෛනික සේවා හයක්, එකම සුපිරි ඇප් එකක්.",
            "Book Any Service Now": "දැන්ම සේවාවක් වෙන්කරවා ගන්න",
            "Flash Deals & Same-Day Delivery in Sri Lanka.": "ශ්‍රී ලංකාවේ විශේෂ දීමනා සහ එදිනම බෙදාහැරීම.",
            "Buy Now (Same-Day COD)": "දැන්ම මිලදී ගන්න (COD)"
        }
    };
})();
(function samedayFullSiteTranslatorPart2() {
    function applySiteLanguage(lang) {
        var dict = (window.SD_FULL_TRANS && window.SD_FULL_TRANS[lang]) || null;
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
        var node;
        while ((node = walker.nextNode())) {
            if (!node.parentElement || node.parentElement.tagName === 'SCRIPT' || node.parentElement.tagName === 'STYLE' || node.parentElement.tagName === 'OPTION') continue;
            var raw = node.nodeValue.trim();
            if (!raw) continue;
            if (!node._origEn) node._origEn = node.nodeValue;

            if (lang === 'en') {
                if (node.nodeValue !== node._origEn) node.nodeValue = node._origEn;
            } else if (dict) {
                var cleanOrig = node._origEn.trim();
                for (var enKey in dict) {
                    if (cleanOrig === enKey || cleanOrig.indexOf(enKey) !== -1) {
                        var translated = node._origEn.replace(enKey, dict[enKey]);
                        if (node.nodeValue !== translated) node.nodeValue = translated;
                        break;
                    }
                }
            }
        }
    }

    setInterval(function() {
        var sel = document.getElementById('langSelectBox') || document.querySelector('.nav-btns select');
        if (sel) {
            if (!sel.dataset.fullLangHooked) {
                sel.dataset.fullLangHooked = '1';
                sel.addEventListener('change', function() {
                    window.SD_LANG = sel.value;
                    applySiteLanguage(sel.value);
                });
            }
            if (window.SD_LANG && window.SD_LANG !== 'en') applySiteLanguage(window.SD_LANG);
        }
    }, 300);
})();
(function sameday100PercentTranslatorAndWatchFix() {
    var watchSvg = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://w3.org" viewBox="0 0 64 64"><rect x="22" y="4" width="20" height="56" rx="6" fill="#334155"/><rect x="14" y="14" width="36" height="36" rx="10" fill="#0f172a" stroke="#94a3b8" stroke-width="2.5"/><rect x="18" y="18" width="28" height="28" rx="7" fill="#1e293b"/><circle cx="32" cy="32" r="9" fill="none" stroke="#22c55e" stroke-width="3"/><path d="M32 27v5l3 3" stroke="#ff914d" stroke-width="2.5" stroke-linecap="round"/></svg>');

    var extraDict = {
        ta: {
            "SAMEDAY ONLINE MALL • ISLAND-WIDE COD": "SAMEDAY ஆன்லைன் மால் • இலங்கை முழுவதும் COD",
            "Pickup Location (Tap 🎯)": "புறப்படும் இடம் (🎯 அழுத்தவும்)",
            "Where to? (Drop-off)": "எங்கே செல்ல வேண்டும்? (சேரும் இடம்)",
            "Tuk-Tuk": "ஆட்டோ (Tuk-Tuk)", "Moto Bike": "மோட்டார் பைக்", "Mini Car AC": "மினி கார் AC", "Family Van": "குடும்ப வேன்",
            "Cash": "பணம் (Cash)", "Card": "கார்டு (Card)", "Activity": "செயல்பாடுகள்", "Account": "கணக்கு",
            "2 min": "2 நிமிடம்", "1 min": "1 நிமிடம்", "4 min": "4 நிமிடம்", "6 min": "6 நிமிடம்",
            "Six everyday services, one super app.": "ஆறு தினசரி சேவைகள், ஒரே சூப்பர் ஆப்.",
            "1. Instant Ride (PickMe Level)": "1. உடனடி சவாரி (Same-Day Ride)",
            "2. Island-wide Parcel & COD": "2. இலங்கை முழுவதும் பார்சல் & COD",
            "3. Mini Lorry & Cargo Truck": "3. மினி லாரி & சரக்கு வாகனம்",
            "4. SameDay Eats (Hot Food)": "4. SameDay உணவு (சூடான உணவு)",
            "5. Self-Drive Car Rental": "5. சுய ஓட்டுநர் கார் வாடகை",
            "6. Book Ahead (Airport & Wedding)": "6. முன்பதிவு (விமான நிலையம் & திருமணம்)",
            "Smart Watch Ultra Series 9": "ஸ்மார்ட் வாட்ச் அல்ட்ரா சீரிஸ் 9",
            "Wireless Noise-Cancel Earbuds": "வயர்லெஸ் இயர்பட்ஸ்",
            "Eid & Party Designer Abaya / Saree": "பெருநாள் & பார்ட்டி அபாயா / சேலை",
            "Men Sports Running Sneakers": "ஆண்கள் ஸ்போர்ட்ஸ் காலணிகள்",
            "Mini UPS Power Backup for Wi-Fi": "Wi-Fi மினி UPS பேக்கப்",
            "Family Gift & Grocery Pack (Kinniya)": "குடும்ப பரிசு & மளிகைப் பொதி (கிண்ணியா)"
        },
        si: {
            "SAMEDAY ONLINE MALL • ISLAND-WIDE COD": "SAMEDAY ඔන්ලයින් මෝල් • දිවයින පුරා COD",
            "Pickup Location (Tap 🎯)": "පිටත්වන ස්ථානය (🎯 ඔබන්න)",
            "Where to? (Drop-off)": "කොහාටද යන්නේ? (ගමනාන්තය)",
            "Tuk-Tuk": "ත්‍රිරෝද රථය", "Moto Bike": "මෝටර් බයිසිකලය", "Mini Car AC": "මිනි කාර් AC", "Family Van": "වෑන් රථය",
            "Cash": "මුදල් (Cash)", "Card": "කාඩ්පත (Card)", "Activity": "ක්‍රියාකාරකම්", "Account": "ගිණුම",
            "Six everyday services, one super app.": "දෛනික සේවා හයක්, එකම සුපිරි ඇප් එකක්.",
            "Smart Watch Ultra Series 9": "ස්මාර්ට් ඔරලෝසුව Ultra Series 9",
            "Wireless Noise-Cancel Earbuds": "රැහැන් රහිත Earbuds",
            "Mini UPS Power Backup for Wi-Fi": "Wi-Fi සඳහා Mini UPS"
        }
    };
    if (window.SD_FULL_TRANS) {
        Object.assign(window.SD_FULL_TRANS.ta, extraDict.ta);
        Object.assign(window.SD_FULL_TRANS.si, extraDict.si);
    }

    setInterval(function() {
        // 1. Remove any third-party brand mention "(DARAZ ALTERNATIVE)"
        document.querySelectorAll('div, span, p').forEach(function(el) {
            if (el.children.length === 0 && el.textContent.indexOf('DARAZ') !== -1) {
                el.textContent = 'SAMEDAY ONLINE MALL • ISLAND-WIDE COD';
            }
        });

        // 2. Clean duplicate broken images on Smart Watch card & show single 3D Watch
        document.querySelectorAll('.prod-card').forEach(function(card) {
            if (card.textContent.indexOf('Smart Watch') !== -1 && !card.dataset.singleWatchFixed) {
                card.dataset.singleWatchFixed = '1';
                card.querySelectorAll('img').forEach(function(im) { im.remove(); });
                var w = document.createElement('img'); w.src = watchSvg;
                w.style.cssText = 'width:56px;height:56px;margin-bottom:8px;display:block;';
                card.prepend(w);
            }
        });

        // 3. Translate ALL Input Box Placeholders (Pickup, Dropoff, etc.)
        var lang = window.SD_LANG || 'en';
        var dict = (window.SD_FULL_TRANS && window.SD_FULL_TRANS[lang]) || null;
        document.querySelectorAll('input[placeholder]').forEach(function(inp) {
            if (!inp.dataset.origPh) inp.dataset.origPh = inp.placeholder;
            if (lang === 'en') {
                if (inp.placeholder !== inp.dataset.origPh) inp.placeholder = inp.dataset.origPh;
            } else if (dict) {
                for (var k in dict) {
                    if (inp.dataset.origPh.indexOf(k) !== -1) { inp.placeholder = dict[k]; break; }
                }
            }
        });
    }, 250);
})();
(function sameday100PercentTrilingualFix() {
    var remTa = {
        "Pickup Location (Tap 🎯 above)": "புறப்படும் இடம் (🎯 அழுத்தவும்)",
        "PARTNER & EARN": "பார்ட்னர் & வருமானம்",
        "Keep 100% of every fare. Grow with SameDay.": "ஒவ்வொரு சவாரியிலும் 100% வருமானம் பெறுங்கள். SameDay உடன் வளருங்கள்.",
        "Partner & Driver Registration": "பார்ட்னர் & டிரைவர் பதிவு",
        "Keep 100% of every fare. Register your Tuk-Tuk, Bike, Car, Van, Lorry, or Shop today.": "ஒவ்வொரு கட்டணத்திலும் 100% பெறுங்கள். உங்கள் ஆட்டோ, பைக், கார், வேன், லாரி அல்லது கடையை இன்றே பதிவு செய்யுங்கள்.",
        "Full Name": "முழுப் பெயர்",
        "Mobile Number (+94 7X XXX XXXX)": "மொபைல் எண் (+94 7X XXX XXXX)",
        "Vehicle Number / Shop Name": "வாகன எண் / கடையின் பெயர்",
        "Submit Partner Application": "பார்ட்னர் விண்ணப்பத்தை சமர்ப்பிக்கவும்",
        "SAMEDAY AI ASSISTANT": "SAMEDAY AI உதவியாளர்",
        "Just say or type what you need.": "உங்களுக்கு என்ன வேண்டும் என்று சொல்லுங்கள் அல்லது டைப் செய்யுங்கள்.",
        "SameDay AI Assistant": "SameDay AI உதவியாளர்",
        "Ask anything about Kinniya rides, island-wide parcel rates, or food delivery.": "கிண்ணியா சவாரிகள், பார்சல் கட்டணங்கள் அல்லது உணவு டெலிவரி பற்றி எதையும் கேளுங்கள்.",
        "Vanakkam! Where would you like to go or send a parcel today?": "வணக்கம்! இன்று நீங்கள் எங்கே செல்ல வேண்டும் அல்லது பார்சல் அனுப்ப வேண்டும்?",
        "Ask SameDay AI": "SameDay AI-யிடம் கேளுங்கள்",
        "Type your question (e.g. Tuk-Tuk fare to Trinco?)": "உங்கள் கேள்வியை டைப் செய்யுங்கள் (உ-ம்: திருகோணமலை ஆட்டோ கட்டணம்?)",
        "Bike, Tuk-Tuk, Mini Car AC, or 8-Seat Van across Kinniya & Trincomalee with live GPS tracking.": "கிண்ணியா & திருகோணமலை முழுவதும் நேரடி GPS கண்காணிப்புடன் பைக், ஆட்டோ, மினி கார் AC அல்லது 8-இருக்கை வேன்.",
        "Same-day local delivery in Kinniya & fast Cash-on-Delivery courier to Colombo, Kandy & island-wide.": "கிண்ணியாவில் அதே நாள் டெலிவரி & கொழும்பு, கண்டி மற்றும் இலங்கை முழுவதும் விரைவான COD கூரியர்.",
        "Move furniture, shop stock, or building materials up to 1 ton with open-bed lorries or covered vans.": "1 டன் வரையிலான தளபாடங்கள், கடை சரக்குகள் அல்லது கட்டுமானப் பொருட்களை பாதுகாப்பாக எடுத்துச் செல்லுங்கள்.",
        "Order from Thavakkal, KBC, Mansoorah, Al Salam, Al Matham & Ceylon Darbar. Pay cash at your door.": "தவக்கல், KBC, மன்சூரா, அல் சலாம், அல் மத்தம் & சிலோன் தர்பார் உணவகங்களிலிருந்து ஆர்டர் செய்யுங்கள்.",
        "Rent cars, vans, or scooters by the day (up to 30 days) from verified local rental shops.": "சரிபார்க்கப்பட்ட உள்ளூர் வாடகை நிலையங்களிலிருந்து கார்கள், வேன்கள் அல்லது ஸ்கூட்டர்களை தினசரி வாடகைக்கு எடுங்கள்.",
        "Pre-book Katunayake (BIA) airport transfers, wedding car fleets, or full-day drivers.": "கட்டுநாயக்க (BIA) விமான நிலையப் பயணம், திருமண கார்கள் அல்லது முழு நாள் டிரைவர்களை முன்பதிவு செய்யுங்கள்."
    };
    var remSi = {
        "Pickup Location (Tap 🎯 above)": "පිටත්වන ස්ථානය (🎯 ඔබන්න)",
        "PARTNER & EARN": "හවුල්කරු සහ ඉපැයීම්",
        "Keep 100% of every fare. Grow with SameDay.": "සෑම ගමන් ගාස්තුවකින්ම 100% ඔබ සතු කරගන්න. SameDay සමඟ දියුණු වන්න.",
        "Partner & Driver Registration": "රියදුරු සහ හවුල්කරු ලියාපදිංචිය",
        "Keep 100% of every fare. Register your Tuk-Tuk, Bike, Car, Van, Lorry, or Shop today.": "ඔබේ ත්‍රිරෝද රථය, බයිසිකලය, කාර්, වෑන්, ලොරි හෝ වෙළඳසැල අදම ලියාපදිංචි කරන්න.",
        "Full Name": "සම්පූර්ණ නම",
        "Mobile Number (+94 7X XXX XXXX)": "ජංගම දුරකථන අංකය (+94 7X XXX XXXX)",
        "Vehicle Number / Shop Name": "වාහන අංකය / වෙළඳසැලේ නම",
        "Submit Partner Application": "ලියාපදිංචි අයදුම්පත යොමු කරන්න",
        "SAMEDAY AI ASSISTANT": "SAMEDAY AI සහායක",
        "Just say or type what you need.": "ඔබට අවශ්‍ය දේ පවසන්න හෝ ටයිප් කරන්න.",
        "SameDay AI Assistant": "SameDay AI සහායක",
        "Ask anything about Kinniya rides, island-wide parcel rates, or food delivery.": "කින්නියා ගමන්, පාර්සල් ගාස්තු හෝ ආහාර බෙදාහැරීම් ගැන ඕනෑම දෙයක් අසන්න.",
        "Vanakkam! Where would you like to go or send a parcel today?": "ආයුබෝවන්! අද ඔබට කොහාටද යාමට හෝ පාර්සලයක් යැවීමට අවශ්‍ය?",
        "Ask SameDay AI": "SameDay AI වෙතින් අසන්න",
        "Type your question (e.g. Tuk-Tuk fare to Trinco?)": "ඔබේ ප්‍රශ්නය ටයිප් කරන්න (උදා: ත්‍රිකුණාමලයට ත්‍රිරෝද රථ ගාස්තුව?)",
        "Bike, Tuk-Tuk, Mini Car AC, or 8-Seat Van across Kinniya & Trincomalee with live GPS tracking.": "කින්නියා සහ ත්‍රිකුණාමලය පුරා සජීවී GPS සමඟ බයිසිකල්, ත්‍රිරෝද රථ, කාර් හෝ වෑන් රථ.",
        "Same-day local delivery in Kinniya & fast Cash-on-Delivery courier to Colombo, Kandy & island-wide.": "කින්නියා තුළ එදිනම බෙදාහැරීම සහ දිවයින පුරා වේගවත් COD කුරියර් සේවාව.",
        "Move furniture, shop stock, or building materials up to 1 ton with open-bed lorries or covered vans.": "ටොන් 1 දක්වා ගෘහ භාණ්ඩ, වෙළඳසැල් භාණ්ඩ හෝ ගොඩනැගිලි ද්‍රව්‍ය ආරක්ෂිතව ප්‍රවාහනය කරන්න.",
        "Order from Thavakkal, KBC, Mansoorah, Al Salam, Al Matham & Ceylon Darbar. Pay cash at your door.": "තවක්කල්, KBC, මන්සූරා, අල් සලාම් සහ සිලෝන් දර්බාර් අවන්හල් වලින් ඇණවුම් කරන්න.",
        "Rent cars, vans, or scooters by the day (up to 30 days) from verified local rental shops.": "විශ්වාසදායක දේශීය කුලී රථ ආයතන වලින් දිනපතා කාර්, වෑන් හෝ ස්කූටර් කුලියට ගන්න.",
        "Pre-book Katunayake (BIA) airport transfers, wedding car fleets, or full-day drivers.": "කටුනායක (BIA) ගුවන් තොටුපළ ගමන්, මංගල රථ හෝ දවස පුරා රියදුරන් කලින් වෙන්කරවා ගන්න."
    };
    if (window.SD_FULL_TRANS) {
        Object.assign(window.SD_FULL_TRANS.ta, remTa);
        Object.assign(window.SD_FULL_TRANS.si, remSi);
    }

    setInterval(function() {
        var lang = window.SD_LANG || 'en';
        var dict = (window.SD_FULL_TRANS && window.SD_FULL_TRANS[lang]) || null;
        document.querySelectorAll('input[placeholder]').forEach(function(inp) {
            if (!inp.dataset.origPh) inp.dataset.origPh = inp.placeholder;
            if (lang === 'en') { inp.placeholder = inp.dataset.origPh; return; }
            if (dict && dict[inp.dataset.origPh]) inp.placeholder = dict[inp.dataset.origPh];
        });
    }, 250);
})();
(function samedayFinalPolishAndNextStepReady() {
    var watchSvg = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://w3.org" viewBox="0 0 64 64"><rect x="22" y="4" width="20" height="56" rx="6" fill="#334155"/><rect x="14" y="14" width="36" height="36" rx="10" fill="#0f172a" stroke="#94a3b8" stroke-width="2.5"/><rect x="18" y="18" width="28" height="28" rx="7" fill="#1e293b"/><circle cx="32" cy="32" r="9" fill="none" stroke="#22c55e" stroke-width="3"/><path d="M32 27v5l3 3" stroke="#ff914d" stroke-width="2.5" stroke-linecap="round"/></svg>');

    var extraTa = {
        "SAFETY & FAQ": "பாதுகாப்பு & கேள்விகள்",
        "Checked drivers. Questions answered.": "சரிபார்க்கப்பட்ட டிரைவர்கள். உங்கள் கேள்விகளுக்குப் பதில்.",
        "How is SameDay.com.lk better than PickMe, Vaanga & Daraz?": "SameDay.com.lk ஏன் மற்ற ஆப்களை விடச் சிறந்தது?",
        "We combine PickMe rides & trucks, Vaanga local Kinniya food & rentals, and Daraz-style online shopping with Same-Day COD into one platform.": "சவாரி, மினி லாரி, உள்ளூர் உணவு, வாடகை கார் மற்றும் ஆன்லைன் ஷாப்பிங் ஆகிய அனைத்தையும் ஒரே ஆப்பில் இணைத்துள்ளோம்.",
        "How do you ensure passenger and parcel safety?": "பயணிகள் மற்றும் பார்சல் பாதுகாப்பை எப்படி உறுதி செய்கிறீர்கள்?",
        "Every driver NIC, driving licence, revenue licence and insurance certificate is verified before approval.": "ஒவ்வொரு டிரைவரின் NIC, ஓட்டுநர் உரிமம், வருமான உரிமம் மற்றும் காப்பீடு சரிபார்க்கப்பட்ட பின்னரே அனுமதிக்கப்படுகிறார்கள்.",
        "How do online sellers get paid for COD orders?": "ஆன்லைன் விற்பனையாளர்களுக்கு COD பணம் எப்படி வழங்கப்படும்?",
        "SameDay settles Cash-on-Delivery payments to local merchants on the very same day.": "உள்ளூர் வியாபாரிகளுக்கு அதே நாளிலேயே COD பணத்தை SameDay பட்டுவாடா செய்கிறது."
    };
    var extraSi = {
        "SAFETY & FAQ": "ආරක්ෂාව සහ ගැටළු",
        "Checked drivers. Questions answered.": "පරීක්ෂා කළ රියදුරන්. ඔබේ ප්‍රශ්නවලට පිළිතුරු.",
        "How is SameDay.com.lk better than PickMe, Vaanga & Daraz?": "SameDay.com.lk අනෙකුත් ඇප් වලට වඩා හොඳ ඇයි?",
        "We combine PickMe rides & trucks, Vaanga local Kinniya food & rentals, and Daraz-style online shopping with Same-Day COD into one platform.": "ගමන්, ලොරි, ආහාර, කුලී රථ සහ ඔන්ලයින් සාප්පු සවාරි සියල්ල එකම ඇප් එකකින් ලබා දෙන්නෙමු.",
        "How do you ensure passenger and parcel safety?": "මගීන්ගේ සහ පාර්සල් වල ආරක්ෂාව තහවුරු කරන්නේ කෙසේද?",
        "Every driver NIC, driving licence, revenue licence and insurance certificate is verified before approval.": "සෑම රියදුරෙකුගේම NIC, රියදුරු බලපත්‍රය සහ රක්ෂණ සහතිකය අනුමැතියට පෙර පරීක්ෂා කෙරේ.",
        "How do online sellers get paid for COD orders?": "COD ඇණවුම් සඳහා වෙළඳුන්ට මුදල් ගෙවන්නේ කෙසේද?",
        "SameDay settles Cash-on-Delivery payments to local merchants on the very same day.": "SameDay එදිනම දේශීය වෙළඳුන්ට COD ගෙවීම් පියවයි."
    };
    if (window.SD_FULL_TRANS) { Object.assign(window.SD_FULL_TRANS.ta, extraTa); Object.assign(window.SD_FULL_TRANS.si, extraSi); }

    setInterval(function() {
        // 1. Replace broken Watch image reliably whenever naturalWidth is 0
        document.querySelectorAll('.prod-card img').forEach(function(im) {
            if ((im.naturalWidth === 0 || im.src.indexOf('Watch') !== -1) && im.src !== watchSvg) im.src = watchSvg;
        });

        // 2. Longest-key-first full sentence translation so short words never break full lines
        var lang = window.SD_LANG || 'en';
        var dict = (window.SD_FULL_TRANS && window.SD_FULL_TRANS[lang]) || null;
        if (!dict || lang === 'en') return;
        var keys = Object.keys(dict).sort(function(a, b) { return b.length - a.length; });
        var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false), n;
        while ((n = w.nextNode())) {
            if (!n.parentElement || n.parentElement.tagName === 'SCRIPT' || n.parentElement.tagName === 'STYLE') continue;
            var base = n._origEn || n.nodeValue;
            var trimmed = base.trim();
            if (!trimmed) continue;
            for (var i = 0; i < keys.length; i++) {
                if (trimmed === keys[i] || trimmed.indexOf(keys[i]) !== -1) {
                    var rep = base.replace(keys[i], dict[keys[i]]);
                    if (n.nodeValue !== rep) n.nodeValue = rep;
                    break;
                }
            }
        }
    }, 300);
})();
(function samedayZeroFlashAndAllServiceClicks() {
    // 1. Instant 0ms hide of old raw layout during initial paint so old cards never flash!
    var hideOld = document.createElement('style');
    hideOld.id = 'sdZeroFlashStyle';
    hideOld.textContent = '.app-box:not([data-sd-painted]) { opacity: 0 !important; } .app-box[data-sd-painted] { opacity: 1 !important; transition: opacity 0.12s ease-out; }';
    document.head.appendChild(hideOld);

    // 2. Fix repeating "ஆட்டோ (ஆட்டோ..." loop inside <option> & text nodes
    if (window.SD_FULL_TRANS) {
        if (window.SD_FULL_TRANS.ta) window.SD_FULL_TRANS.ta["Tuk-Tuk"] = "ஆட்டோ";
        if (window.SD_FULL_TRANS.si) window.SD_FULL_TRANS.si["Tuk-Tuk"] = "ත්‍රිරෝද රථය";
    }

    // 3. Make ALL 6 cards inside "All Services" page open their exact Full-Screen Service Page!
    document.addEventListener('click', function(e) {
        var card = e.target.closest('.info-card');
        if (!card || typeof window.openServiceFullScreen !== 'function') return;
        var t = card.textContent;
        if (t.indexOf('1.') !== -1) window.openServiceFullScreen('ride');
        else if (t.indexOf('2.') !== -1) window.openServiceFullScreen('courier');
        else if (t.indexOf('3.') !== -1) window.openServiceFullScreen('truck');
        else if (t.indexOf('4.') !== -1) window.openServiceFullScreen('food');
        else if (t.indexOf('5.') !== -1) window.openServiceFullScreen('rental');
        else if (t.indexOf('6.') !== -1) window.openServiceFullScreen('ahead');
    });

    setInterval(function() {
        var box = document.querySelector('.app-box');
        if (box && !box.querySelector('#htab-ride')) box.dataset.sdPainted = '1';

        // Clean any already-repeated text inside select options
        document.querySelectorAll('option').forEach(function(opt) {
            if (opt.textContent.indexOf('ஆட்டோ (ஆட்டோ') !== -1) {
                opt.textContent = '🛺 ஆட்டோ / Auto Driver';
            }
        });
    }, 100);
})();
(function samedayCleanStabilizerFromCheckpoint() {
    // 1. Make All Services & Shop appear in 0ms (remove initial opacity:0 delay)
    var oldHide = document.getElementById('sdZeroFlashStyle');
    if (oldHide) oldHide.remove();

    var fixCss = document.createElement('style');
    fixCss.textContent = '#sdFullScreenOverlay{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;overflow:hidden!important}#sdFixedHomeBtn{position:fixed!important;top:14px!important;left:14px!important;z-index:2147483647!important;background:#0f172a!important;color:#fff!important;border:2px solid #fff!important;padding:9px 15px!important;border-radius:20px!important;font-weight:800!important;font-size:0.84rem!important;box-shadow:0 4px 12px rgba(0,0,0,0.35)!important;cursor:pointer!important}';
    document.head.appendChild(fixCss);

    setInterval(function() {
        var ov = document.getElementById('sdFullScreenOverlay');
        var backBtn = document.getElementById('sdFixedHomeBtn');

        // 2. Keep "← Home" button always visible inside SameDay Rides
        if (!ov || ov.style.display !== 'block') {
            if (backBtn) backBtn.remove();
            return;
        }
        if (!backBtn) {
            backBtn = document.createElement('button');
            backBtn.id = 'sdFixedHomeBtn';
            backBtn.textContent = '← Home';
            backBtn.onclick = function() { ov.style.display = 'none'; backBtn.remove(); };
            document.body.appendChild(backBtn);
        }

        // 3. Stop Sheet internal scrolling & enable clean 3-stage drag on Mobile App + PC
        var sh = ov.querySelector('#sdZeroLagSheet, #sdFreshAndroidSheet, #sdSolidSheet, #sdRideSheet');
        if (!sh || sh.dataset.clean3Stage) return;
        sh.dataset.clean3Stage = '1';
        sh.style.overflow = 'hidden';
        sh.style.touchAction = 'none';

        var h = sh.offsetHeight || 420;
        var pTop = 0, pMid = Math.round(h * 0.35), pBot = Math.max(225, h - 145);
        var curY = pMid, sY = 0, bY = pMid, drag = false, moved = false;

        function moveTo(y, anim) {
            curY = Math.max(pTop, Math.min(pBot, y));
            sh.style.transition = anim ? 'transform 0.22s cubic-bezier(0.22,1,0.36,1)' : 'none';
            sh.style.transform = 'translate3d(0,' + curY + 'px,0)';
        }
        moveTo(pMid, false);

        sh.ontouchstart = function(e) { if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return; drag = true; moved = false; sY = e.touches.item(0).clientY; bY = curY; sh.style.transition = 'none'; };
        sh.ontouchmove = function(e) { if (!drag) return; var dy = e.touches.item(0).clientY - sY; if (Math.abs(dy) > 4) moved = true; if (moved) { e.preventDefault(); moveTo(bY + dy, false); } };
        sh.ontouchend = function() { if (!drag) return; drag = false; if (moved) moveTo(curY < (pTop + pMid) / 2 ? pTop : (curY < (pMid + pBot) / 2 ? pMid : pBot), true); };
        sh.onmousedown = function(e) { if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return; drag = true; moved = false; sY = e.clientY; bY = curY; sh.style.transition = 'none'; };
        window.addEventListener('mousemove', function(e) { if (!drag) return; var dy = e.clientY - sY; if (Math.abs(dy) > 4) moved = true; if (moved) moveTo(bY + dy, false); });
        window.addEventListener('mouseup', function() { if (!drag) return; drag = false; if (moved) moveTo(curY < (pTop + pMid) / 2 ? pTop : (curY < (pMid + pBot) / 2 ? pMid : pBot), true); });
    }, 200);
})();
(function fixZoomTopNavHomeBtnAndFontScale() {
    var st = document.createElement('style');
    st.textContent = `
        html, body { zoom: 1 !important; overflow-x: hidden !important; width: 100% !important; margin: 0 !important; }
        .top-nav { position: sticky !important; top: 0 !important; z-index: 9999 !important; width: 100% !important; }
        html[data-sd-lang="ta"] body, html[data-sd-lang="si"] body { font-size: 13.5px !important; }
        html[data-sd-lang="ta"] h1, html[data-sd-lang="si"] h1 { font-size: 2.1rem !important; line-height: 1.25 !important; }
        html[data-sd-lang="ta"] h2, html[data-sd-lang="si"] h2 { font-size: 1.55rem !important; }
        html[data-sd-lang="ta"] h3, html[data-sd-lang="si"] h3 { font-size: 1.02rem !important; }
        html[data-sd-lang="ta"] button, html[data-sd-lang="si"] button,
        html[data-sd-lang="ta"] input, html[data-sd-lang="si"] input { font-size: 0.85rem !important; }
        #sdRideHomeBtn {
            position: fixed !important; top: 16px !important; left: 16px !important;
            z-index: 2147483647 !important; background: #0f172a !important; color: #ffffff !important;
            border: 2px solid #ffffff !important; padding: 9px 16px !important; border-radius: 22px !important;
            font-weight: 800 !important; font-size: 0.85rem !important; cursor: pointer !important;
            box-shadow: 0 4px 14px rgba(0,0,0,0.35) !important; display: none;
        }
    `;
    document.head.appendChild(st);

    var homeBtn = document.createElement('button');
    homeBtn.id = 'sdRideHomeBtn';
    homeBtn.textContent = '← Home';
    homeBtn.onclick = function() {
        var ov = document.getElementById('sdFullScreenOverlay');
        if (ov) ov.style.display = 'none';
        homeBtn.style.display = 'none';
        document.body.style.overflow = '';
    };
    document.body.appendChild(homeBtn);

    setInterval(function() {
        document.documentElement.setAttribute('data-sd-lang', window.SD_LANG || 'en');
        var ov = document.getElementById('sdFullScreenOverlay');
        var open = ov && ov.style.display === 'block';
        homeBtn.style.display = open ? 'block' : 'none';
        document.body.style.overflow = open ? 'hidden' : '';
    }, 150);
})();
(function samedayKeyword3LangCardsAndTamilScale() {
    var st = document.createElement('style');
    st.textContent = 'html[data-sd-lang="ta"] .app-box h3{font-size:0.9rem!important;line-height:1.25!important}html[data-sd-lang="ta"] .app-box p{font-size:0.76rem!important;line-height:1.35!important}';
    document.head.appendChild(st);

    var c = 'https://jsdelivr.net';
    function matchService(txt) {
        if (/Instant Ride|உடனடி சவாரி|ත්‍රිරෝද රථ|ගමන්/i.test(txt)) return { k: 'ride', u: c + 'Auto%20rickshaw/3D/auto_rickshaw_3d.png' };
        if (/Parcel|பார்சல்|පාර්සල්/i.test(txt)) return { k: 'courier', u: c + 'Package/3D/package_3d.png' };
        if (/Mini Lorry|மினி லாரி|මිනි ලොරි|ලොරි/i.test(txt)) return { k: 'truck', u: c + 'Delivery%20truck/3D/delivery_truck_3d.png' };
        if (/SameDay Eats|SameDay உணவு|ආහාර/i.test(txt)) return { k: 'food', u: c + 'Hamburger/3D/hamburger_3d.png' };
        if (/Self-Drive|சுய ஓட்டுநர்|කුලියට/i.test(txt)) return { k: 'rental', u: c + 'Automobile/3D/automobile_3d.png' };
        if (/Book Ahead|முன்பதிவு|වෙන්කරන්න/i.test(txt)) return { k: 'ahead', u: c + 'Airplane/3D/airplane_3d.png' };
        return null;
    }

    setInterval(function() {
        var box = document.querySelector('.app-box');
        if (!box) return;
        var activeNav = document.querySelector('.nav-item.active');
        if (!activeNav || activeNav.id !== 'nav-services') return;

        box.querySelectorAll('h3').forEach(function(h3) {
            var card = h3.parentElement;
            if (!card) return;
            var info = matchService(card.textContent);
            if (!info) return;

            // 1. Always inject 3D Icon in Tamil, Sinhala & English
            if (!card.querySelector('img')) {
                var im = document.createElement('img');
                im.src = info.u;
                im.style.cssText = 'width:54px;height:54px;object-fit:contain;margin-bottom:8px;display:block;';
                card.prepend(im);
            }

            // 2. Direct click to open exact service page in English, Tamil & Sinhala
            if (!card.dataset.sd3LangOk) {
                card.dataset.sd3LangOk = '1';
                card.style.cursor = 'pointer';
                card.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    if (typeof window.openServiceFullScreen === 'function') window.openServiceFullScreen(info.k);
                }, true);
            }
        });
    }, 150);
})();
(function samedayFoundationZoomDragAndRestaurants() {
    var vp = document.querySelector('meta[name="viewport"]');
    if (vp) vp.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');

    // 1. Lock Zoom & Single-Row Compact Navbar (Fixes Home & SameDay Ride zoom-in completely!)
    var st = document.createElement('style');
    st.textContent = 'html,body{zoom:1!important;width:100%!important;max-width:100vw!important;overflow-x:hidden!important}.nav-item{padding:4px 8px!important;font-size:0.74rem!important;white-space:nowrap!important}#sdFullScreenOverlay{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;overflow:hidden!important;z-index:99999!important}';
    document.head.appendChild(st);

    // 2. Restore Kinniya Restaurants inside SameDay Eats
    var origOpen = window.openServiceFullScreen;
    window.openServiceFullScreen = function(tab) {
        if (origOpen) origOpen(tab);
        window.scrollTo(0, 0);
        if (tab === 'food') {
            var ov = document.getElementById('sdFullScreenOverlay');
            var inp = ov && ov.querySelector('#fsG1');
            if (inp && !ov.querySelector('#sdRestSel')) {
                var sel = document.createElement('select');
                sel.id = 'sdRestSel';
                sel.className = 'sd-fs-inp';
                sel.innerHTML = '<option>🍽️ Thavakkal Hotel (Kinniya)</option><option>🍗 KBC Fried Chicken</option><option>🍛 Mansoorah Restaurant</option><option>🥘 Al Salam Hotel</option><option>🍲 Al Matham Biriyani</option><option>🍛 Ceylon Darbar</option>';
                inp.parentNode.insertBefore(sel, inp);
                inp.placeholder = 'Order Items (e.g. 2 Chicken Biriyani, 1 Kottu)';
                var btn = ov.querySelector('button[onclick*="sdGoWA"]');
                if (btn) btn.onclick = function() { window.sdGoWA('SameDay Eats: ' + sel.value + ' | Items: ' + inp.value + ' | Address: ' + ov.querySelector('#fsG2').value); };
            }
        }
    };

    // 3. Guaranteed Mobile App & PC 3-Stage Touch Drag for Ride Sheet
    setInterval(function() {
        var ov = document.getElementById('sdFullScreenOverlay');
        if (!ov || ov.style.display !== 'block') return;
        var sh = ov.querySelector('#sdZeroLagSheet, #sdFreshAndroidSheet, #sdSolidSheet, #sdRideSheet');
        if (!sh || sh.dataset.v20TouchFixed) return;
        sh.dataset.v20TouchFixed = '1';
        sh.style.touchAction = 'none';

        var h = sh.offsetHeight || 420, pTop = 0, pMid = Math.round(h * 0.35), pBot = Math.max(225, h - 145);
        var curY = pMid, sY = 0, bY = pMid, drag = false, mv = false;
        function snap(y, anim) { curY = Math.max(pTop, Math.min(pBot, y)); sh.style.transition = anim ? 'transform 0.22s ease-out' : 'none'; sh.style.transform = 'translate3d(0,' + curY + 'px,0)'; }
        snap(pMid, false);

        sh.addEventListener('touchstart', function(e) { if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return; drag = true; mv = false; sY = e.touches.item(0).clientY; bY = curY; sh.style.transition = 'none'; }, { passive: true });
        sh.addEventListener('touchmove', function(e) { if (!drag) return; var dy = e.touches.item(0).clientY - sY; if (Math.abs(dy) > 4) mv = true; if (mv) { e.preventDefault(); snap(bY + dy, false); } }, { passive: false });
        sh.addEventListener('touchend', function() { if (!drag) return; drag = false; if (mv) snap(curY < (pTop + pMid) / 2 ? pTop : (curY < (pMid + pBot) / 2 ? pMid : pBot), true); });
    }, 150);
})();
(function samedayVaangaFullStorefrontsAndSingleHome() {
    // 1. Wipe ALL duplicate Home buttons & fix page viewport zoom strictly
    var cleanCss = document.createElement('style');
    cleanCss.textContent = 'html,body{margin:0!important;padding:0!important;width:100%!important;overflow-x:hidden!important}#sdRideHomeBtn,#sdFixedHomeBtn,#sdTopLeftHomeBtn,#sdGuaranteedBackBtn,#sdSingleMasterHome{display:none!important}#sdOneCleanHomeBtn{position:fixed!important;top:12px!important;left:12px!important;z-index:2147483647!important;background:#0f172a!important;color:#fff!important;border:2px solid #fff!important;padding:8px 14px!important;border-radius:20px!important;font-weight:800!important;font-size:0.82rem!important;box-shadow:0 4px 12px rgba(0,0,0,0.35)!important;cursor:pointer!important}';
    document.head.appendChild(cleanCss);

    var oneBtn = document.createElement('button');
    oneBtn.id = 'sdOneCleanHomeBtn';
    oneBtn.textContent = '← Home';
    oneBtn.style.display = 'none';
    oneBtn.onclick = function() {
        var ov = document.getElementById('sdFullScreenOverlay');
        if (ov) ov.style.display = 'none';
        oneBtn.style.display = 'none';
        document.body.style.overflow = '';
    };
    document.body.appendChild(oneBtn);

    setInterval(function() {
        var ov = document.getElementById('sdFullScreenOverlay');
        var open = ov && ov.style.display === 'block';
        oneBtn.style.display = open ? 'block' : 'none';
        if (open) ov.querySelectorAll('button').forEach(function(b) { if (b.id !== 'sdOneCleanHomeBtn' && b.textContent.indexOf('Home') !== -1) b.remove(); });
    }, 100);

    // 2. Full Vaanga-Style Restaurant Storefronts -> Click Restaurant -> Full Menu + Live Cart
    var origOpen = window.openServiceFullScreen;
    window.openServiceFullScreen = function(tab) {
        if (origOpen) origOpen(tab);
        if (tab !== 'food') return;
        var ov = document.getElementById('sdFullScreenOverlay');
        if (!ov) return;
        var isDark = !document.body.classList.contains('light-mode');
        var bg = isDark ? '#0b1120' : '#f1f5f9', card = isDark ? '#1e293b' : '#ffffff', txt = isDark ? '#f8fafc' : '#0f172a';

        var stores = [
            { id: 'thavakkal', name: 'Thavakkal Hotel', tag: 'Biriyani • South Indian • Family Meals', rate: '4.9', time: '20-25 min', fee: 'LKR 100', badge: '🔥 Best Seller', items: [{ n: 'Special Chicken Dum Biriyani', p: 850 }, { n: 'Mutton Dum Biriyani', p: 1300 }, { n: 'Ghee Roast Masala Dosa', p: 450 }, { n: 'Chicken 65 (8 Pcs)', p: 750 }] },
            { id: 'kbc', name: 'KBC Fried Chicken', tag: 'Crispy Chicken • Burgers • Wraps', rate: '4.8', time: '15-20 min', fee: 'LKR 80', badge: '⚡ Fast Delivery', items: [{ n: 'Crispy Bucket Chicken (4 Pcs)', p: 1200 }, { n: 'Zinger Crispy Chicken Burger', p: 780 }, { n: 'Spicy Chicken Twister Wrap', p: 650 }, { n: 'French Fries (Large)', p: 450 }] },
            { id: 'mansoorah', name: 'Mansoorah Restaurant', tag: 'Cheese Kottu • Nasigoreng • Grill', rate: '4.8', time: '25-30 min', fee: 'LKR 100', badge: '⭐ Top Rated', items: [{ n: 'Beef Cheese Kottu Parotta', p: 950 }, { n: 'Chicken Masala Kottu', p: 750 }, { n: 'Seafood Nasigoreng', p: 1100 }, { n: 'BBQ Tandoori Half Chicken', p: 1250 }] },
            { id: 'alsalam', name: 'Al Salam & Al Matham', tag: 'Arabic Mandi • Shawarma • Juices', rate: '4.9', time: '20-30 min', fee: 'Free', badge: '🎁 Free Delivery', items: [{ n: 'Arabic Chicken Mandi (Full)', p: 1600 }, { n: 'Lebanese Chicken Shawarma', p: 550 }, { n: 'Fresh Avocado Milkshake', p: 420 }, { n: 'Falooda Royal Glass', p: 380 }] }
        ];
        var activeStore = null, cart = {}, search = '';

        ov.innerHTML = '<div style="position:fixed;inset:0;background:' + bg + ';color:' + txt + ';overflow-y:auto;padding:56px 14px 100px;"><div style="max-width:640px;margin:0 auto;" id="sdEatsBody"></div></div><div id="sdEatsCartBar" style="position:fixed;bottom:14px;left:14px;right:14px;max-width:612px;margin:0 auto;background:#16a34a;color:#fff;padding:13px 18px;border-radius:18px;display:none;justify-content:space-between;align-items:center;font-weight:800;box-shadow:0 8px 24px rgba(22,163,74,0.4);cursor:pointer;z-index:80;"></div>';

        window._sdOpenStore = function(sid) { activeStore = stores.filter(function(s) { return s.id === sid; })[0] || null; paintEats(); };
        window._sdCartAdd = function(key, price, delta) {
            if (!cart[key]) cart[key] = { qty: 0, price: price };
            cart[key].qty = Math.max(0, cart[key].qty + delta);
            if (cart[key].qty === 0) delete cart[key];
            paintEats();
        };

        function paintEats() {
            var body = document.getElementById('sdEatsBody');
            if (!activeStore) {
                body.innerHTML = '<div style="background:linear-gradient(135deg,#ea580c,#ff5e62);color:#fff;padding:14px 16px;border-radius:18px;margin-bottom:12px;"><div style="font-size:0.74rem;font-weight:800;opacity:0.9;">KINNIYA FOOD FESTIVAL</div><div style="font-size:1.1rem;font-weight:800;">Free Delivery on orders above LKR 1,500!</div></div><input id="sdStoreSearch" class="sd-fs-inp" placeholder="🔍 Search restaurants or dishes (Biriyani, Kottu, Burger)..." value="' + search + '"><h3 style="margin:10px 0;font-size:1.05rem;">🏪 Popular Restaurants in Kinniya</h3>' + stores.filter(function(s) { return !search || s.name.toLowerCase().indexOf(search) !== -1 || s.tag.toLowerCase().indexOf(search) !== -1; }).map(function(s) {
                    return '<div onclick="window._sdOpenStore(\'' + s.id + '\')" style="background:' + card + ';border-radius:18px;padding:14px;margin-bottom:10px;border:1px solid rgba(148,163,184,0.25);cursor:pointer;"><div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:1.05rem;">' + s.name + '</strong><span style="background:rgba(22,163,74,0.15);color:#16a34a;padding:3px 9px;border-radius:10px;font-size:0.74rem;font-weight:800;">⭐ ' + s.rate + '</span></div><div style="font-size:0.8rem;opacity:0.75;margin:4px 0 8px;">' + s.tag + '</div><div style="display:flex;gap:10px;font-size:0.75rem;font-weight:700;"><span>🕒 ' + s.time + '</span><span>🛵 Delivery: ' + s.fee + '</span><span style="color:#ea580c;">' + s.badge + '</span></div></div>';
                }).join('');
                document.getElementById('sdStoreSearch').oninput = function(e) { search = e.target.value.toLowerCase(); paintEats(); };
            } else {
                body.innerHTML = '<button onclick="window._sdOpenStore(null)" style="background:rgba(148,163,184,0.2);border:none;color:inherit;padding:7px 13px;border-radius:12px;font-weight:700;margin-bottom:10px;cursor:pointer;">← All Restaurants</button><div style="background:' + card + ';padding:14px;border-radius:18px;margin-bottom:12px;border:1px solid rgba(148,163,184,0.25);"><h2 style="font-size:1.2rem;">' + activeStore.name + '</h2><div style="font-size:0.8rem;opacity:0.75;">' + activeStore.tag + ' • ⭐ ' + activeStore.rate + ' • 🕒 ' + activeStore.time + '</div></div>' + activeStore.items.map(function(it) {
                    var k = activeStore.name + ' - ' + it.n, q = (cart[k] && cart[k].qty) || 0;
                    return '<div style="background:' + card + ';padding:13px;border-radius:15px;margin-bottom:8px;border:1px solid rgba(148,163,184,0.2);display:flex;justify-content:space-between;align-items:center;"><div><strong>' + it.n + '</strong><div style="color:#16a34a;font-weight:800;font-size:0.85rem;">LKR ' + it.p + '</div></div><div style="display:flex;align-items:center;gap:8px;">' + (q > 0 ? '<button onclick="window._sdCartAdd(\'' + k + '\',' + it.p + ',-1)" style="width:28px;height:28px;border-radius:8px;border:1px solid #cbd5e1;background:transparent;color:inherit;font-weight:800;cursor:pointer;">-</button><strong>' + q + '</strong>' : '') + '<button onclick="window._sdCartAdd(\'' + k + '\',' + it.p + ',1)" style="padding:6px 12px;border-radius:10px;border:none;background:#16a34a;color:#fff;font-weight:800;cursor:pointer;">+ Add</button></div></div>';
                }).join('') + '<input id="sdFoodAddr" class="sd-fs-inp" style="margin-top:10px;" placeholder="📍 Enter Delivery Address & Mobile Number">';
            }

            var totalQty = 0, totalAmt = 0, orderLines = [];
            for (var key in cart) { totalQty += cart[key].qty; totalAmt += cart[key].qty * cart[key].price; orderLines.push(key + ' x' + cart[key].qty); }
            var bar = document.getElementById('sdEatsCartBar');
            if (totalQty > 0) {
                bar.style.display = 'flex';
                bar.innerHTML = '<span>🛒 ' + totalQty + ' Item(s) • LKR ' + totalAmt + '</span><span>Confirm COD Order ➔</span>';
                bar.onclick = function() { var addr = (document.getElementById('sdFoodAddr') && document.getElementById('sdFoodAddr').value) || 'Kinniya'; window.sdGoWA('SameDay Eats Order: ' + orderLines.join(', ') + ' | Total: LKR ' + totalAmt + ' | Address: ' + addr); };
            } else { bar.style.display = 'none'; }
        }
        paintEats();
    };
})();
(function samedayBrandNewIsolatedRideOverlay() {
    var pinSm = '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="#ef4444" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>';
    var pinLg = '<svg viewBox="0 0 64 64" width="46" height="46" style="display:block;margin:0 auto;filter:drop-shadow(0 5px 8px rgba(0,0,0,0.45));"><path d="M32 6C20.4 6 11 15.4 11 27c0 14.5 21 30 21 30s21-15.5 21-30C53 15.4 43.6 6 32 6z" fill="#ef4444"/><circle cx="32" cy="26" r="8" fill="#ffffff"/></svg>';

    var prevOpen = window.openServiceFullScreen;
    window.openServiceFullScreen = function(tab) {
        if (tab !== 'ride') { if (prevOpen) prevOpen(tab); return; }

        var oldOv = document.getElementById('sdFullScreenOverlay');
        if (oldOv) oldOv.style.display = 'none';
        var oldRoot = document.getElementById('sdIsolatedRideRoot');
        if (oldRoot) oldRoot.remove();

        var dark = !document.body.classList.contains('light-mode');
        var bg = dark ? '#0f172a' : '#ffffff', fg = dark ? '#f8fafc' : '#0f172a', ibg = dark ? '#1e293b' : '#f1f5f9';

        var root = document.createElement('div');
        root.id = 'sdIsolatedRideRoot';
        root.style.cssText = 'position:fixed;inset:0;width:100vw;height:100dvh;overflow:hidden;z-index:2147483645;background:#e2e8f0;';
        root.innerHTML = '<div id="sdIsoMap" style="position:absolute;inset:0;width:100%;height:100%;z-index:1;"></div>' +
            '<button id="sdIsoHome" style="position:fixed;top:16px;left:16px;z-index:50;background:#0f172a;color:#fff;border:2px solid #fff;padding:9px 16px;border-radius:20px;font-weight:800;font-size:0.85rem;cursor:pointer;">← Home</button>' +
            '<button id="sdIsoGps" style="position:fixed;top:16px;right:16px;z-index:50;width:44px;height:44px;border-radius:50%;background:#fff;border:1px solid #cbd5e1;font-size:1.2rem;cursor:pointer;">🎯</button>' +
            '<div id="sdIsoPin" style="position:fixed;top:36%;left:50%;transform:translate(-50%,-100%);z-index:45;display:none;pointer-events:none;text-align:center;"><div style="background:#0f172a;color:#fff;padding:4px 10px;border-radius:10px;font-size:0.74rem;font-weight:800;margin-bottom:3px;">Drag map to set pin</div>' + pinLg + '</div>' +
            '<button id="sdIsoOk" style="position:fixed;bottom:170px;left:50%;transform:translateX(-50%);z-index:46;display:none;background:#16a34a;color:#fff;border:none;padding:11px 22px;border-radius:20px;font-weight:800;cursor:pointer;">✅ Confirm Spot</button>' +
            '<div id="sdIsoSheet" style="position:fixed;left:0;right:0;bottom:0;z-index:30;background:' + bg + ';color:' + fg + ';border-radius:22px 22px 0 0;padding:12px 16px 20px;box-shadow:0 -8px 28px rgba(0,0,0,0.3);touch-action:none;">' +
            '<div style="width:44px;height:5px;border-radius:4px;background:#94a3b8;margin:0 auto 12px;"></div>' +
            '<div style="position:relative;margin-bottom:10px;"><input id="sdIsoFrom" value="Kinniya Town Center" placeholder="Pickup Location" style="all:unset;box-sizing:border-box;display:block;width:100%;height:44px;padding:10px 44px 10px 12px;border-radius:12px;border:1.5px solid #cbd5e1;background:' + ibg + ';color:' + fg + ';font-size:0.9rem;"><button id="sdIsoP1" type="button" style="position:absolute;right:6px;top:6px;width:32px;height:32px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;">' + pinSm + '</button></div>' +
            '<div style="position:relative;margin-bottom:12px;"><input id="sdIsoTo" placeholder="Where to? (Drop-off)" style="all:unset;box-sizing:border-box;display:block;width:100%;height:44px;padding:10px 44px 10px 12px;border-radius:12px;border:1.5px solid #cbd5e1;background:' + ibg + ';color:' + fg + ';font-size:0.9rem;"><button id="sdIsoP2" type="button" style="position:absolute;right:6px;top:6px;width:32px;height:32px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;">' + pinSm + '</button></div>' +
            '<div id="sdIsoVeh" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:12px;text-align:center;font-size:0.78rem;font-weight:800;">' +
            '<div data-v="Tuk-Tuk (LKR 150)" style="padding:8px 4px;border-radius:12px;border:2px solid #16a34a;background:rgba(22,163,74,0.12);cursor:pointer;">🛺<br>Tuk-Tuk<br><span style="color:#16a34a;">LKR 150</span></div>' +
            '<div data-v="Moto Bike (LKR 100)" style="padding:8px 4px;border-radius:12px;border:1px solid #cbd5e1;cursor:pointer;">🏍️<br>Bike<br><span style="color:#16a34a;">LKR 100</span></div>' +
            '<div data-v="Mini Car AC (LKR 350)" style="padding:8px 4px;border-radius:12px;border:1px solid #cbd5e1;cursor:pointer;">🚗<br>Mini Car<br><span style="color:#16a34a;">LKR 350</span></div>' +
            '<div data-v="Family Van (LKR 600)" style="padding:8px 4px;border-radius:12px;border:1px solid #cbd5e1;cursor:pointer;">🚐<br>Van<br><span style="color:#16a34a;">LKR 600</span></div></div>' +
            '<button id="sdIsoBook" style="width:100%;height:46px;border-radius:14px;border:none;background:#16a34a;color:#fff;font-weight:800;font-size:0.95rem;cursor:pointer;">Request Same-Day Ride</button></div>';
        document.body.appendChild(root);

        var map = null, dot = null, selVeh = 'Tuk-Tuk (LKR 150)', targetInp = null;
        if (typeof L !== 'undefined') {
            map = L.map('sdIsoMap', { zoomControl: false, dragging: true, touchZoom: true }).setView([8.4981, 81.1818], 16);
            L.tileLayer('https://{s}.' + 'tile.openstreetmap.' + 'org/{z}/{x}/{y}.png', { subdomains: 'abc', maxZoom: 19 }).addTo(map);
            dot = L.circleMarker([8.4981, 81.1818], { radius: 8, color: '#fff', weight: 3, fillColor: '#2563eb', fillOpacity: 1 }).addTo(map);
            setTimeout(function() { map.invalidateSize(); map.panBy(new Array(0, 95)); }, 100);
        }

        var sh = document.getElementById('sdIsoSheet');
        var h = sh.offsetHeight || 340, pTop = 0, pMid = Math.round(h * 0.22), pBot = Math.max(155, h - 140);
        var curY = pMid, sY = 0, bY = pMid, drag = false, mv = false;
        function snap(y, anim) { curY = Math.max(pTop, Math.min(pBot, y)); sh.style.transition = anim ? 'transform 0.22s ease-out' : 'none'; sh.style.transform = 'translate3d(0,' + curY + 'px,0)'; }
        snap(pMid, false);

        sh.ontouchstart = function(e) { if (e.target.tagName === 'INPUT' || e.target.closest('button')) return; drag = true; mv = false; sY = e.touches.item(0).clientY; bY = curY; sh.style.transition = 'none'; };
        sh.ontouchmove = function(e) { if (!drag) return; var dy = e.touches.item(0).clientY - sY; if (Math.abs(dy) > 4) mv = true; if (mv) { e.preventDefault(); snap(bY + dy, false); } };
        sh.ontouchend = function() { if (!drag) return; drag = false; if (mv) snap(curY < (pTop + pMid) / 2 ? pTop : (curY < (pMid + pBot) / 2 ? pMid : pBot), true); };
        sh.onmousedown = function(e) { if (e.target.tagName === 'INPUT' || e.target.closest('button')) return; drag = true; mv = false; sY = e.clientY; bY = curY; sh.style.transition = 'none'; };
        window.onmousemove = function(e) { if (!drag) return; var dy = e.clientY - sY; if (Math.abs(dy) > 4) mv = true; if (mv) snap(bY + dy, false); };
        window.onmouseup = function() { if (!drag) return; drag = false; if (mv) snap(curY < (pTop + pMid) / 2 ? pTop : (curY < (pMid + pBot) / 2 ? pMid : pBot), true); };

        document.getElementById('sdIsoHome').onclick = function() { root.remove(); };
        document.getElementById('sdIsoGps').onclick = function() {
            var gb = this; gb.textContent = '⏳';
            navigator.geolocation.getCurrentPosition(function(p) {
                var la = p.coords.latitude, ln = p.coords.longitude;
                document.getElementById('sdIsoFrom').value = la.toFixed(5) + ', ' + ln.toFixed(5);
                if (map && dot) { dot.setLatLng([la, ln]); map.setView([la, ln], 17); setTimeout(function() { map.panBy(new Array(0, 95)); }, 80); }
                gb.textContent = '🎯';
            }, function() { gb.textContent = '🎯'; });
        };
        document.getElementById('sdIsoP1').onclick = function() { targetInp = document.getElementById('sdIsoFrom'); document.getElementById('sdIsoPin').style.display = 'block'; document.getElementById('sdIsoOk').style.display = 'block'; snap(pBot, true); };
        document.getElementById('sdIsoP2').onclick = function() { targetInp = document.getElementById('sdIsoTo'); document.getElementById('sdIsoPin').style.display = 'block'; document.getElementById('sdIsoOk').style.display = 'block'; snap(pBot, true); };
        document.getElementById('sdIsoOk').onclick = function() {
            if (targetInp) targetInp.value = map ? (map.getCenter().lat.toFixed(5) + ', ' + map.getCenter().lng.toFixed(5)) : '8.49810, 81.18180';
            document.getElementById('sdIsoPin').style.display = 'none'; document.getElementById('sdIsoOk').style.display = 'none'; snap(pMid, true);
        };
        document.querySelectorAll('#sdIsoVeh > div').forEach(function(vc) {
            vc.onclick = function() {
                document.querySelectorAll('#sdIsoVeh > div').forEach(function(x) { x.style.border = '1px solid #cbd5e1'; x.style.background = 'transparent'; });
                vc.style.border = '2px solid #16a34a'; vc.style.background = 'rgba(22,163,74,0.12)'; selVeh = vc.getAttribute('data-v');
            };
        });
        document.getElementById('sdIsoBook').onclick = function() {
            window.sdGoWA('Same-Day Ride: ' + selVeh + ' | From: ' + document.getElementById('sdIsoFrom').value + ' | To: ' + document.getElementById('sdIsoTo').value);
        };
    };
})();
(function samedayFloatingCompactRideCard() {
    var st = document.createElement('style');
    st.textContent = `
        #sdIsoSheet {
            left: 12px !important; right: 12px !important; bottom: 12px !important;
            max-width: 460px !important; margin: 0 auto !important;
            border-radius: 24px !important; padding: 10px 14px 14px !important;
            box-shadow: 0 12px 32px rgba(0,0,0,0.32) !important;
            max-height: 78dvh !important; overflow: hidden !important;
            transition: height 0.24s cubic-bezier(0.22,1,0.36,1) !important;
        }
        #sdIsoSheet[data-snap="low"] { height: 132px !important; }
        #sdIsoSheet[data-snap="mid"] { height: 228px !important; }
        #sdIsoSheet[data-snap="high"] { height: 295px !important; }
    `;
    document.head.appendChild(st);

    setInterval(function() {
        var oldOv = document.getElementById('sdFullScreenOverlay');
        if (oldOv && oldOv.style.display === 'block' && oldOv.textContent.indexOf('Tuk-Tuk') !== -1) {
            oldOv.style.display = 'none';
            if (typeof window.openServiceFullScreen === 'function') window.openServiceFullScreen('ride');
        }

        var sh = document.getElementById('sdIsoSheet');
        if (!sh || sh.dataset.floatCardReady) return;
        sh.dataset.floatCardReady = '1';
        sh.style.transform = 'none';
        sh.setAttribute('data-snap', 'mid');

        var stages = ['low', 'mid', 'high'];
        var idx = 1, startY = 0, moving = false;

        function setStage(newIdx) {
            idx = Math.max(0, Math.min(2, newIdx));
            sh.setAttribute('data-snap', stages[idx]);
        }

        // Tap top handle bar to cycle Low -> Mid -> High, or Drag up/down smoothly!
        var handle = sh.firstElementChild;
        if (handle) {
            handle.style.cssText = 'width:52px;height:6px;border-radius:4px;background:#64748b;margin:0 auto 10px;cursor:pointer;';
            handle.onclick = function() { setStage((idx + 1) % 3); };
        }

        sh.addEventListener('touchstart', function(e) {
            if (e.target.tagName === 'INPUT' || e.target.closest('button')) return;
            startY = e.touches[0].clientY; moving = true;
        }, { passive: true });
        sh.addEventListener('touchend', function(e) {
            if (!moving) return; moving = false;
            var dy = e.changedTouches[0].clientY - startY;
            if (dy < -25) setStage(idx + 1);
            else if (dy > 25) setStage(idx - 1);
        });
        sh.addEventListener('mousedown', function(e) {
            if (e.target.tagName === 'INPUT' || e.target.closest('button')) return;
            startY = e.clientY; moving = true;
        });
        window.addEventListener('mouseup', function(e) {
            if (!moving) return; moving = false;
            var dy = e.clientY - startY;
            if (dy < -25) setStage(idx + 1);
            else if (dy > 25) setStage(idx - 1);
        });
    }, 100);
})();
