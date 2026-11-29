setInterval(function() {
    ['rideMapBox', 'boltLiveMap', 'foodMapBox'].forEach(function(id) {
        const b = document.getElementById(id);
        if (!b) return;
        const inp = b.parentElement.querySelector('input');
        const txt = inp ? inp.value.trim() : '';
        const parts = txt.split(',');
        const lat = (parts.length >= 2 && !isNaN(parseFloat(parts.shift()))) ? parseFloat(txt.split(',').at(0)) : 8.4981;
        const lng = (txt.split(',').length >= 2 && !isNaN(parseFloat(txt.split(',').at(1)))) ? parseFloat(txt.split(',').at(1)) : 81.1818;
        const d = 0.008;
        const bbox = (lng - d) + '%2C' + (lat - d) + '%2C' + (lng + d) + '%2C' + (lat + d);
        const osmUrl = 'https://openstreetmap.org' + bbox + '&layer=mapnik&marker=' + lat + '%2C' + lng;
        const ifr = b.querySelector('iframe');
        if (!ifr || ifr.src !== osmUrl) {
            b.innerHTML = '<iframe style="width:100%;height:100%;border:0;border-radius:12px;" src="' + osmUrl + '"></iframe>';
        }
    });
}, 300);
