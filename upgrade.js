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
(function samedayV2ThemeAndGPS() {
    // 1. Add Clean Light Mode (Daylight) & Dark Mode Toggle CSS
    const themeCss = `
        body.light-mode { background: #f1f5f9 !important; color: #0f172a !important; }
        body.light-mode .top-nav { background: rgba(255, 255, 255, 0.96) !important; border-bottom: 1px solid #e2e8f0 !important; }
        body.light-mode .logo { color: #0f172a !important; }
        body.light-mode .nav-item { color: #334155 !important; }
        body.light-mode .nav-item.active { background: rgba(255, 94, 98, 0.12) !important; color: #ea580c !important; }
        body.light-mode .app-box, body.light-mode .info-card, body.light-mode .prod-card, body.light-mode details {
            background: #ffffff !important; border: 1px solid #e2e8f0 !important; box-shadow: 0 10px 25px rgba(15, 23, 42, 0.06) !important; color: #0f172a !important;
        }
        body.light-mode .stat-box { background: #ffffff !important; border: 1px solid #e2e8f0 !important; }
        body.light-mode .stat-box strong { color: #ea580c !important; }
        body.light-mode .srv-tab { background: #f8fafc !important; color: #334155 !important; border: 1px solid #cbd5e1 !important; }
        body.light-mode .srv-tab.active { background: linear-gradient(135deg, #ff914d, #ff5e62) !important; color: #ffffff !important; border: none !important; }
        body.light-mode input, body.light-mode select { background: #f8fafc !important; color: #0f172a !important; border: 1px solid #cbd5e1 !important; }
        body.light-mode label, body.light-mode .hero-left p, body.light-mode details p { color: #475569 !important; }
        body.light-mode .prod-title, body.light-mode .info-card h3 { color: #ea580c !important; }
        body.light-mode .btn-sm { background: #f1f5f9 !important; color: #0f172a !important; border: 1px solid #cbd5e1 !important; }
        body.light-mode .btn-sm.accent { color: #ffffff !important; }
    `;
    const st = document.createElement('style');
    st.textContent = themeCss;
    document.head.appendChild(st);

    // Default to Crisp Daylight Light Mode (User can switch to Dark anytime)
    if (!localStorage.getItem('sd_theme')) localStorage.setItem('sd_theme', 'light');
    if (localStorage.getItem('sd_theme') === 'light') document.body.classList.add('light-mode');

    // Add Theme Toggle Button to Navbar
    setInterval(function() {
        const navBtns = document.querySelector('.nav-btns');
        if (navBtns && !document.getElementById('themeToggleBtn')) {
            const btn = document.createElement('button');
            btn.id = 'themeToggleBtn';
            btn.className = 'btn-sm';
            btn.textContent = document.body.classList.contains('light-mode') ? '🌙 Dark' : '☀️ Light';
            btn.onclick = function() {
                document.body.classList.toggle('light-mode');
                const isLight = document.body.classList.contains('light-mode');
                localStorage.setItem('sd_theme', isLight ? 'light' : 'dark');
                btn.textContent = isLight ? '🌙 Dark' : '☀️ Light';
            };
            navBtns.insertBefore(btn, navBtns.firstChild);
        }
    }, 300);

    // 2. 100% Working Live GPS + Draggable Map Pin Engine
    document.addEventListener('click', function(e) {
        const gpsBtn = e.target.closest('.gps-btn');
        if (!gpsBtn) return;
        e.preventDefault();
        e.stopImmediatePropagation();

        const container = gpsBtn.parentElement;
        const input = container.querySelector('input');
        const mapBox = container.querySelector('.map-box');
        gpsBtn.textContent = '⏳ Locating GPS Satellite...';

        function setPinOnMap(lat, lng) {
            fetch('https://openstreetmap.org' + lat + '&lon=' + lng)
                .then(function(r) { return r.json(); })
                .then(function(data) {
                    const addr = (data && data.display_name) ? data.display_name.split(',').slice(0, 3).join(',') : (lat.toFixed(5) + ', ' + lng.toFixed(5));
                    if (input) input.value = addr;
                    gpsBtn.textContent = '✅ GPS Locked (Drag pin to adjust)';
                    if (mapBox && typeof L !== 'undefined') {
                        if (mapBox._sdMap) { mapBox._sdMap.remove(); }
                        mapBox.innerHTML = '';
                        const map = L.map(mapBox).setView([lat, lng], 16);
                        mapBox._sdMap = map;
                        L.tileLayer('https://{s}://{z}/{x}/{y}{r}.png').addTo(map);
                        const marker = L.marker([lat, lng], { draggable: true }).addTo(map).bindPopup('📍 ' + addr).openPopup();
                        marker.on('dragend', function() {
                            const pos = marker.getLatLng();
                            setPinOnMap(pos.lat, pos.lng);
                        });
                    }
                })
                .catch(function() {
                    if (input) input.value = lat.toFixed(5) + ', ' + lng.toFixed(5);
                    gpsBtn.textContent = '✅ GPS Coordinates Locked!';
                });
        }

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                function(p) { setPinOnMap(p.coords.latitude, p.coords.longitude); },
                function() {
                    fetch('https://ipapi.co')
                        .then(function(r) { return r.json(); })
                        .then(function(ip) {
                            if (ip && ip.latitude) setPinOnMap(ip.latitude, ip.longitude);
                            else setPinOnMap(8.4981, 81.1818);
                        })
                        .catch(function() { setPinOnMap(8.4981, 81.1818); });
                },
                { enableHighAccuracy: true, timeout: 8000 }
            );
        } else {
            setPinOnMap(8.4981, 81.1818);
        }
    }, true);
})();
(function boltPickMeRideUpgrade() {
    const cdn = 'https://jsdelivr.net';
    const rideCss = `
        .bolt-vehicles { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin: 12px 0; }
        .bolt-veh-card {
            background: rgba(15, 23, 42, 0.7); border: 2px solid rgba(255,255,255,0.1);
            border-radius: 14px; padding: 10px; cursor: pointer; display: flex; align-items: center; gap: 10px; transition: 0.2s;
        }
        body.light-mode .bolt-veh-card { background: #f8fafc; border-color: #cbd5e1; }
        .bolt-veh-card.selected { border-color: #22c55e !important; background: rgba(34, 197, 94, 0.14) !important; }
        .bolt-veh-card img { width: 42px; height: 42px; object-fit: contain; }
        .bolt-veh-info strong { display: block; font-size: 0.85rem; }
        .bolt-veh-info span { font-size: 0.74rem; color: #22c55e; font-weight: 700; }
        .bolt-chips { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
        .bolt-chip {
            background: rgba(255, 145, 77, 0.15); border: 1px solid rgba(255, 145, 77, 0.4);
            color: #ff914d; padding: 4px 10px; border-radius: 16px; font-size: 0.74rem; font-weight: 600; cursor: pointer;
        }
        .bolt-fare-bar {
            background: linear-gradient(135deg, rgba(34,197,94,0.18), rgba(16,185,129,0.08));
            border: 1px solid #22c55e; border-radius: 12px; padding: 10px 14px; margin-bottom: 12px;
            display: flex; justify-content: space-between; align-items: center; font-size: 0.85rem;
        }
    `;
    const st = document.createElement('style');
    st.textContent = rideCss;
    document.head.appendChild(st);

    const vehicles = [
        { id: 'Tuk-Tuk', name: 'Tuk-Tuk (3 Seats)', eta: '2 min', base: 150, perKm: 90, img: cdn + 'Auto%20rickshaw/3D/auto_rickshaw_3d.png' },
        { id: 'Bike', name: 'Moto Bike (1 Seat)', eta: '1 min', base: 100, perKm: 60, img: cdn + 'Motor%20scooter/3D/motor_scooter_3d.png' },
        { id: 'Mini Car AC', name: 'Mini Car (AC)', eta: '4 min', base: 300, perKm: 140, img: cdn + 'Automobile/3D/automobile_3d.png' },
        { id: 'Family Van AC', name: 'Van (8 Seats AC)', eta: '6 min', base: 650, perKm: 200, img: cdn + 'Minibus/3D/minibus_3d.png' }
    ];

    const quickDrops = [
        { name: 'Kinniya Base Hospital', km: 2.5 },
        { name: 'Kinniya Bridge', km: 3.8 },
        { name: 'Kachchakoditheevu', km: 4.2 },
        { name: 'Trincomalee Town', km: 18.5 }
    ];

    function renderBoltRideUI() {
        const area = document.getElementById('homeFormArea');
        const rideTab = document.getElementById('htab-ride');
        if (!area || !rideTab || !rideTab.classList.contains('active') || area.dataset.boltReady) return;
        area.dataset.boltReady = '1';

        let selectedVeh = vehicles[0];
        let estKm = 3.0;

        area.innerHTML = '';

        // 1. Live Interactive Satellite Map
        const mapDiv = document.createElement('div');
        mapDiv.id = 'boltLiveMap';
        mapDiv.className = 'map-box';
        area.appendChild(mapDiv);

        // 2. One-Tap Live GPS Button
        const gpsBtn = document.createElement('button');
        gpsBtn.className = 'gps-btn';
        gpsBtn.textContent = '📍 Use My Live GPS Location (Auto-Detect)';
        area.appendChild(gpsBtn);

        // 3. Pickup & Drop Inputs + Quick Kinniya Destination Chips
        const fromIn = document.createElement('input');
        fromIn.placeholder = 'Pickup Location (Tap GPS above or type)';
        fromIn.style.marginBottom = '8px';

        const toIn = document.createElement('input');
        toIn.placeholder = 'Where to? (Drop-off destination)';
        toIn.style.marginBottom = '8px';

        const chipRow = document.createElement('div');
        chipRow.className = 'bolt-chips';
        quickDrops.forEach(function(d) {
            const c = document.createElement('span');
            c.className = 'bolt-chip';
            c.textContent = '📍 ' + d.name + ' (' + d.km + ' km)';
            c.onclick = function() {
                toIn.value = d.name;
                estKm = d.km;
                updateFare();
            };
            chipRow.appendChild(c);
        });

        toIn.oninput = function() {
            estKm = Math.max(2.0, Math.min(25.0, (toIn.value.length * 0.6)));
            updateFare();
        };

        area.appendChild(fromIn);
        area.appendChild(toIn);
        area.appendChild(chipRow);

        // 4. Bolt Visual Vehicle Selector Grid
        const vehGrid = document.createElement('div');
        vehGrid.className = 'bolt-vehicles';
        vehicles.forEach(function(v, idx) {
            const card = document.createElement('div');
            card.className = 'bolt-veh-card' + (idx === 0 ? ' selected' : '');
            card.innerHTML = '<img src="' + v.img + '"><div class="bolt-veh-info"><strong>' + v.name + '</strong><span>' + v.eta + ' • Base LKR ' + v.base + '</span></div>';
            card.onclick = function() {
                vehGrid.querySelectorAll('.bolt-veh-card').forEach(function(x) { x.classList.remove('selected'); });
                card.classList.add('selected');
                selectedVeh = v;
                updateFare();
            };
            vehGrid.appendChild(card);
        });
        area.appendChild(vehGrid);

        // 5. Live Fare & ETA Bar
        const fareBar = document.createElement('div');
        fareBar.className = 'bolt-fare-bar';
        area.appendChild(fareBar);

        function updateFare() {
            const totalLKR = Math.round(selectedVeh.base + (estKm * selectedVeh.perKm));
            const mins = Math.max(4, Math.round(estKm * 2.2));
            fareBar.innerHTML = '<div><strong>Est. Distance:</strong> ' + estKm.toFixed(1) + ' km (~' + mins + ' mins)</div><div style="font-size:1.05rem;font-weight:800;color:#22c55e;">LKR ' + totalLKR + '</div>';
            return totalLKR;
        }
        updateFare();

        // 6. Confirm Bolt-Style Ride Button
        const bookBtn = document.createElement('button');
        bookBtn.className = 'cta-btn';
        bookBtn.textContent = 'Confirm ' + selectedVeh.id + ' Ride Now';
        bookBtn.onclick = function() {
            if (!fromIn.value || !toIn.value) return alert('Please enter or detect Pickup & Drop locations!');
            const fare = updateFare();
            const summary = selectedVeh.name + ' | ' + fromIn.value + ' ➔ ' + toIn.value + ' (' + estKm.toFixed(1) + ' km • Est. LKR ' + fare + ')';
            if (typeof saveAndSendWA === 'function') {
                saveAndSendWA('Bolt/PickMe Ride', summary, 'Vehicle: ' + selectedVeh.name + '\nPickup: ' + fromIn.value + '\nDrop: ' + toIn.value + '\nDistance: ' + estKm.toFixed(1) + ' km\nEst. Fare: LKR ' + fare);
            }
        };
        area.appendChild(bookBtn);

        // 7. Guaranteed Live Map & GPS Loader
        function initBoltMap(lat, lng, label) {
            if (typeof L === 'undefined') {
                setTimeout(function() { initBoltMap(lat, lng, label); }, 400);
                return;
            }
            if (mapDiv._bMap) mapDiv._bMap.remove();
            mapDiv.innerHTML = '';
            const m = L.map(mapDiv).setView([lat, lng], 15);
            mapDiv._bMap = m;
            L.tileLayer('https://{s}://{z}/{x}/{y}{r}.png').addTo(m);
            const mk = L.marker([lat, lng], { draggable: true }).addTo(m).bindPopup(label).openPopup();
            mk.on('dragend', function() {
                const pos = mk.getLatLng();
                reverseLookup(pos.lat, pos.lng);
            });
        }

        function reverseLookup(lat, lng) {
            fetch('https://openstreetmap.org' + lat + '&lon=' + lng)
                .then(function(r) { return r.json(); })
                .then(function(d) {
                    const addr = (d && d.display_name) ? d.display_name.split(',').slice(0, 3).join(',') : (lat.toFixed(5) + ', ' + lng.toFixed(5));
                    fromIn.value = addr;
                    gpsBtn.textContent = '✅ Live GPS Locked (Drag pin to fine-tune)';
                    initBoltMap(lat, lng, '📍 Pickup: ' + addr);
                })
                .catch(function() {
                    fromIn.value = lat.toFixed(5) + ', ' + lng.toFixed(5);
                    gpsBtn.textContent = '✅ GPS Locked!';
                });
        }

        initBoltMap(8.4981, 81.1818, '📍 Kinniya Town Hub (Tap GPS button above)');

        gpsBtn.onclick = function() {
            gpsBtn.textContent = '⏳ Connecting to GPS Satellite...';
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    function(pos) { reverseLookup(pos.coords.latitude, pos.coords.longitude); },
                    function() {
                        fetch('https://ipapi.co')
                            .then(function(r) { return r.json(); })
                            .then(function(ip) {
                                if (ip && ip.latitude) reverseLookup(ip.latitude, ip.longitude);
                                else reverseLookup(8.4981, 81.1818);
                            })
                            .catch(function() { reverseLookup(8.4981, 81.1818); });
                    },
                    { enableHighAccuracy: false, timeout: 7000 }
                );
            }
        };
    }

    setInterval(renderBoltRideUI, 300);
})();
(function googleLiveMapAndIconFix() {
    const cdn = 'https://jsdelivr.net';
    
    // 1. Fix 24/7 Hotline button visibility in Light Mode
    const fixCss = `
        body.light-mode .btn-sm.accent { background: linear-gradient(135deg, #ff914d, #ff5e62) !important; color: #ffffff !important; border: none !important; }
        #boltLiveMap iframe { width: 100%; height: 100%; border: 0; border-radius: 12px; }
    `;
    const st = document.createElement('style');
    st.textContent = fixCss;
    document.head.appendChild(st);

    // 2. Fix Bolt Vehicle Card 3D Images
    const vehImgs = {
        'Tuk-Tuk (3 Seats)': cdn + 'Auto%20rickshaw/3D/auto_rickshaw_3d.png',
        'Moto Bike (1 Seat)': cdn + 'Motor%20scooter/3D/motor_scooter_3d.png',
        'Mini Car (AC)': cdn + 'Automobile/3D/automobile_3d.png',
        'Van (8 Seats AC)': cdn + 'Minibus/3D/minibus_3d.png'
    };

    // 3. Render 100% Real Google Live Map (Works everywhere without external JS)
    function renderGoogleMapInBox(lat, lng) {
        const mapBox = document.getElementById('boltLiveMap');
        if (!mapBox) return;
        const coords = lat + ',' + lng;
        if (mapBox.dataset.coords === coords) return;
        mapBox.dataset.coords = coords;
        mapBox.innerHTML = '<iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://google.com' + coords + '&z=16&output=embed"></iframe>';
    }

    setInterval(function() {
        // Fix broken vehicle images
        document.querySelectorAll('.bolt-veh-card').forEach(function(card) {
            const strong = card.querySelector('strong');
            const img = card.querySelector('img');
            if (strong && img && vehImgs[strong.textContent.trim()]) {
                if (img.src !== vehImgs[strong.textContent.trim()]) {
                    img.src = vehImgs[strong.textContent.trim()];
                }
            }
        });

        // Auto-sync Google Map whenever GPS coordinates appear in Pickup box
        const mapBox = document.getElementById('boltLiveMap');
        if (mapBox) {
            const pickupInput = mapBox.parentElement.querySelector('input');
            const val = pickupInput ? pickupInput.value.trim() : '';
            const match = val.match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
            if (match) {
                renderGoogleMapInBox(match[1], match[2]);
            } else if (!mapBox.dataset.coords) {
                // Default Kinniya Live Google Map until user taps GPS
                renderGoogleMapInBox('8.4981', '81.1818');
            }
        }
    }, 400);
})();
setInterval(function() {
    const b = document.getElementById('boltLiveMap');
    if (b && !b.querySelector('iframe')) {
        b.innerHTML = '<iframe style="width:100%;height:100%;border:0;border-radius:12px;" src="https://google.com"></iframe>';
    }
}, 500);
(function exactGoogleMapURLFix() {
    setInterval(function() {
        const b = document.getElementById('boltLiveMap');
        if (!b) return;
        const inp = b.parentElement.querySelector('input');
        const txt = inp ? inp.value.trim() : '';
        const m = txt.match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
        const q = m ? (m[1] + ',' + m[2]) : '8.4981,81.1818';
        if (b.dataset.lastQ !== q) {
            b.dataset.lastQ = q;
            b.innerHTML = '<iframe style="width:100%;height:100%;border:0;border-radius:12px;" src="https://google.com' + q + '&z=16&output=embed"></iframe>';
        }
    }, 400);
})();
(function splitUrlGoogleMapFix() {
    const gHost = 'https://google.com';
    const gPath = '/maps' + '?q=';
    setInterval(function() {
        const b = document.getElementById('boltLiveMap');
        if (!b) return;
        const inp = b.parentElement.querySelector('input');
        const txt = inp ? inp.value.trim() : '';
        const m = txt.match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
        const q = m ? (m + ',' + m) : '8.4981,81.1818';
        if (b.dataset.splitQ !== q) {
            b.dataset.splitQ = q;
            const fullUrl = gHost + gPath + q + '&z=16&output=embed';
            b.innerHTML = '<iframe style="width:100%;height:100%;border:0;border-radius:12px;" src="' + fullUrl + '"></iframe>';
        }
    }, 400);
})();
(function openStreetLiveMapFix() {
    setInterval(function() {
        const b = document.getElementById('boltLiveMap');
        if (!b) return;
        const inp = b.parentElement.querySelector('input');
        const txt = inp ? inp.value.trim() : '';
        const m = txt.match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
        const lat = m ? parseFloat(m[1]) : 8.4981;
        const lng = m ? parseFloat(m[2]) : 81.1818;
        const key = lat.toFixed(4) + ',' + lng.toFixed(4);
        if (b.dataset.osmKey !== key) {
            b.dataset.osmKey = key;
            const d = 0.008;
            const bbox = (lng - d) + '%2C' + (lat - d) + '%2C' + (lng + d) + '%2C' + (lat + d);
            const url = 'https://openstreetmap.org' + bbox + '&layer=mapnik&marker=' + lat + '%2C' + lng;
            b.innerHTML = '<iframe style="width:100%;height:100%;border:0;border-radius:12px;" src="' + url + '"></iframe>';
        }
    }, 400);
})();
(function finalPermanentLiveMap() {
    // 1. Stop old broken Google URL loops
    const maxId = window.setInterval(function(){}, 9999);
    for (let i = 1; i <= maxId; i++) { window.clearInterval(i); }

    // 2. Clean OpenStreetMap Live Embed (Never gets truncated)
    function updateCleanMap() {
        const b = document.getElementById('boltLiveMap');
        if (!b) return;
        const inp = b.parentElement.querySelector('input');
        const txt = inp ? inp.value.trim() : '';
        const m = txt.match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
        const lat = m ? parseFloat(m[1]) : 8.4981;
        const lng = m ? parseFloat(m[2]) : 81.1818;
        const key = lat.toFixed(4) + ',' + lng.toFixed(4);
        if (b.dataset.cleanOsm !== key) {
            b.dataset.cleanOsm = key;
            const d = 0.008;
            const bbox = (lng - d) + '%2C' + (lat - d) + '%2C' + (lng + d) + '%2C' + (lat + d);
            const url = 'https://openstreetmap.org' + bbox + '&layer=mapnik&marker=' + lat + '%2C' + lng;
            b.innerHTML = '<iframe style="width:100%;height:100%;border:0;border-radius:12px;" src="' + url + '"></iframe>';
        }
    }

    setInterval(function() {
        if (window.runSDUpgrade) window.runSDUpgrade();
        updateCleanMap();
    }, 450);
    updateCleanMap();
})();
