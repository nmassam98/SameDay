(function() {
    const cdn = 'https://jsdelivr.net';
    const css = `
        .sa-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin: 10px 0; }
        .sa-card { border: 2px solid rgba(148,163,184,0.3); border-radius: 12px; padding: 9px; cursor: pointer; display: flex; align-items: center; gap: 8px; transition: 0.2s; }
        .sa-card.active { border-color: #22c55e; background: rgba(34,197,94,0.12); }
        .sa-card img { width: 36px; height: 36px; object-fit: contain; }
        .sa-chips { display: flex; gap: 6px; flex-wrap: wrap; margin: 6px 0 10px; }
        .sa-chip { background: rgba(255,145,77,0.15); border: 1px solid rgba(255,145,77,0.4); color: #ff914d; padding: 4px 10px; border-radius: 14px; font-size: 0.72rem; font-weight: 700; cursor: pointer; }
        .sa-chip.active { background: #ff914d; color: #fff; }
        .sa-fare { background: rgba(34,197,94,0.15); border: 1px solid #22c55e; border-radius: 10px; padding: 9px 12px; margin: 10px 0; display: flex; justify-content: space-between; align-items: center; font-size: 0.85rem; }
        .sa-food-item { display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; border: 1px solid rgba(148,163,184,0.25); border-radius: 10px; margin-bottom: 6px; font-size: 0.82rem; }
        .sa-add-btn { background: #22c55e; color: #fff; border: none; padding: 4px 10px; border-radius: 8px; font-weight: 700; cursor: pointer; }
    `;
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

    function renderLiveOSM(box, lat, lng) {
        if (!box) return;
        const key = lat.toFixed(4) + ',' + lng.toFixed(4);
        if (box.dataset.osm === key) return;
        box.dataset.osm = key;
        const d = 0.007;
        const bbox = (lng - d) + '%2C' + (lat - d) + '%2C' + (lng + d) + '%2C' + (lat + d);
        const u = 'https://openstreetmap.org' + bbox + '&layer=mapnik&marker=' + lat + '%2C' + lng;
        box.innerHTML = '<iframe style="width:100%;height:100%;border:0;border-radius:12px;" src="' + u + '"></iframe>';
    }

    function enhanceAllTabs() {
        const area = document.getElementById('homeFormArea');
        if (!area) return;

        // Always keep any .map-box alive with real OpenStreetMap
        area.querySelectorAll('.map-box').forEach(function(b) {
            const inp = area.querySelector('input');
            const p = inp ? inp.value.split(',') : [];
            const ok = p.length >= 2 && !isNaN(parseFloat(p.at(0))) && !isNaN(parseFloat(p.at(1)));
            renderLiveOSM(b, ok ? parseFloat(p.at(0)) : 8.4981, ok ? parseFloat(p.at(1)) : 81.1818);
        });

        // 1. BOLT / PICKME RIDE TAB
        const rTab = document.getElementById('htab-ride');
        if (rTab && rTab.classList.contains('active') && !area.dataset.v2Ride) {
            area.dataset.v2Ride = '1';
            const fleet = [
                { name: 'Tuk-Tuk', sub: '2 min • 3 Seats', base: 150, km: 90, img: cdn + 'Auto%20rickshaw/3D/auto_rickshaw_3d.png' },
                { name: 'Moto Bike', sub: '1 min • 1 Seat', base: 100, km: 60, img: cdn + 'Motor%20scooter/3D/motor_scooter_3d.png' },
                { name: 'Mini Car AC', sub: '4 min • 4 Seats', base: 300, km: 140, img: cdn + 'Automobile/3D/automobile_3d.png' },
                { name: 'Family Van', sub: '6 min • 8 Seats', base: 650, km: 200, img: cdn + 'Minibus/3D/minibus_3d.png' }
            ];
            let chosen = fleet.at(0), dist = 3.0;
            const sel = area.querySelector('select');
            const inps = area.querySelectorAll('input');
            const cta = area.querySelector('.cta-btn');
            if (sel && inps.length >= 2 && cta) {
                sel.parentElement.style.display = 'none';
                const chips = document.createElement('div'); chips.className = 'sa-chips';
                [['Kinniya Hospital', 2.5], ['Kinniya Bridge', 3.8], ['Kachchakoditheevu', 4.5], ['Trincomalee Town', 18.5]].forEach(function(it) {
                    const c = document.createElement('span'); c.className = 'sa-chip'; c.textContent = '📍 ' + it.at(0);
                    c.onclick = function() { inps.at(1).value = it.at(0); dist = it.at(1); upFare(); };
                    chips.appendChild(c);
                });
                inps.at(1).parentElement.appendChild(chips);

                const grid = document.createElement('div'); grid.className = 'sa-grid';
                fleet.forEach(function(v, i) {
                    const card = document.createElement('div'); card.className = 'sa-card' + (i === 0 ? ' active' : '');
                    card.innerHTML = '<img src="' + v.img + '"><div><strong style="font-size:0.83rem;display:block;">' + v.name + '</strong><span style="font-size:0.71rem;color:#22c55e;font-weight:700;">' + v.sub + '</span></div>';
                    card.onclick = function() {
                        grid.querySelectorAll('.sa-card').forEach(x => x.classList.remove('active'));
                        card.classList.add('active'); chosen = v; upFare();
                    };
                    grid.appendChild(card);
                });
                area.insertBefore(grid, cta);

                const fBar = document.createElement('div'); fBar.className = 'sa-fare';
                area.insertBefore(fBar, cta);
                function upFare() {
                    const tot = Math.round(chosen.base + dist * chosen.km);
                    fBar.innerHTML = '<span><strong>Est. Trip:</strong> ' + dist.toFixed(1) + ' km</span><strong style="color:#22c55e;font-size:1rem;">LKR ' + tot + '</strong>';
                    cta.textContent = 'Confirm ' + chosen.name + ' (LKR ' + tot + ')';
                    sel.innerHTML = '<option>' + chosen.name + ' (Est. LKR ' + tot + ')</option>';
                }
                inps.at(1).oninput = function() { dist = Math.max(2, Math.min(25, inps.at(1).value.length * 0.6)); upFare(); };
                upFare();
            }
        }

        // 2. VAANGA-STYLE EATS TAB (Categories + Menu + Add to Cart)
        const fTab = document.getElementById('htab-food');
        if (fTab && fTab.classList.contains('active') && !area.dataset.v2Food) {
            area.dataset.v2Food = '1';
            const menu = [
                { cat: 'Biriyani', name: 'Chicken Dum Biriyani (Full)', price: 950 },
                { cat: 'Biriyani', name: 'Beef Special Biriyani', price: 1100 },
                { cat: 'Kottu & Rice', name: 'Chicken Cheese Kottu', price: 850 },
                { cat: 'Kottu & Rice', name: 'Seafood Fried Rice', price: 900 },
                { cat: 'Shawarma', name: 'Jumbo Chicken Shawarma', price: 550 },
                { cat: 'Drinks', name: 'Kinniya Special Faluda', price: 350 }
            ];
            let cart = [];
            const inps = area.querySelectorAll('input');
            const cta = area.querySelector('.cta-btn');
            if (inps.length >= 1 && cta) {
                const wrap = document.createElement('div');
                const cats = document.createElement('div'); cats.className = 'sa-chips';
                const list = document.createElement('div');
                ['All', 'Biriyani', 'Kottu & Rice', 'Shawarma', 'Drinks'].forEach(function(cat, idx) {
                    const c = document.createElement('span'); c.className = 'sa-chip' + (idx === 0 ? ' active' : '');
                    c.textContent = cat;
                    c.onclick = function() {
                        cats.querySelectorAll('.sa-chip').forEach(x => x.classList.remove('active'));
                        c.classList.add('active'); renderMenu(cat);
                    };
                    cats.appendChild(c);
                });
                function renderMenu(filter) {
                    list.innerHTML = '';
                    menu.filter(m => filter === 'All' || m.cat === filter).forEach(function(item) {
                        const row = document.createElement('div'); row.className = 'sa-food-item';
                        row.innerHTML = '<div><strong>' + item.name + '</strong><br><span style="color:#22c55e;font-weight:700;">LKR ' + item.price + '</span></div>';
                        const add = document.createElement('button'); add.className = 'sa-add-btn'; add.textContent = '+ Add';
                        add.onclick = function(ev) {
                            ev.preventDefault(); cart.push(item);
                            const sum = cart.reduce((a, b) => a + b.price, 0);
                            inps.at(0).value = cart.map(x => x.name).join(', ') + ' (Total: LKR ' + sum + ')';
                            cta.textContent = 'Order Food (' + cart.length + ' items • LKR ' + sum + ')';
                        };
                        row.appendChild(add); list.appendChild(row);
                    });
                }
                renderMenu('All');
                wrap.appendChild(cats); wrap.appendChild(list);
                inps.at(0).parentElement.insertBefore(wrap, inps.at(0));
            }
        }
    }
    setInterval(enhanceAllTabs, 300);
})();
