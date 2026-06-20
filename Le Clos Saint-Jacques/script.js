/* Nav scroll */
var nav = document.getElementById('nav');
window.addEventListener('scroll', function() {
    if (window.innerWidth <= 768) return;
    nav.style.borderBottomColor = window.scrollY > 60
        ? 'rgba(141,184,122,.35)'
        : 'rgba(141,184,122,.18)';
});

/* Hamburger */
var hamburger = document.getElementById('hamburger');
var navMobile = document.getElementById('navMobile');
hamburger.addEventListener('click', function() {
    navMobile.classList.toggle('open');
});
function closeMobileNav() {
    navMobile.classList.remove('open');
}

/* ──── MENU LIVRE ──── */
var currentSpread = 1;
var totalSpreads = 3;

function openMenu() {
    document.getElementById('menuCover').style.display = 'none';
    document.getElementById('menuBook').classList.add('open');
    currentSpread = 1;
    updateSpread();
}

function closeMenu() {
    document.getElementById('menuBook').classList.remove('open');
    document.getElementById('menuCover').style.display = 'flex';
}

function menuPage(dir) {
    var next = currentSpread + dir;
    if (next < 1 || next > totalSpreads) return;
    currentSpread = next;
    updateSpread();
}

function updateSpread() {
    document.querySelectorAll('.menu-spread').forEach(function(el) {
        el.classList.remove('active');
    });
    var spread = document.getElementById('spread' + currentSpread);
    if (spread) spread.classList.add('active');

    document.getElementById('menuIndicator').textContent = currentSpread + ' / ' + totalSpreads;
    document.getElementById('menuPrev').disabled = currentSpread === 1;
    document.getElementById('menuNext').disabled = currentSpread === totalSpreads;
}

/* ──── HERO MOBILE (photo forêt + titre exemple) ──── */
(function () {
    if (window.innerWidth > 768) return;

    /* Photo de fond */
    var heroBg = document.querySelector('#hero .hero-bg');
    if (heroBg) {
        heroBg.innerHTML =
            '<img src="hero-foret.png" alt="Le Clos Saint-Jacques" style="height:100%;object-position:center top;">' +
            '<div class="hero-overlay" style="background:linear-gradient(to bottom,rgba(6,11,7,0) 0%,rgba(6,11,7,.1) 40%,rgba(6,11,7,.72) 68%,rgba(6,11,7,.92) 100%);"></div>';
    }

    /* Contenu texte */
    var content = document.querySelector('#hero .hero-content');
    if (content) {
        content.innerHTML =
            '<h1 class="hero-m-title">Le clos<br>saint Jacques</h1>' +
            '<div class="hero-m-ornement">✦</div>' +
            '<p class="hero-m-sub">Cuisine de saison<br>au c&oelig;ur de la for&ecirc;t</p>';
    }
})();

/* ──── MENU COVER MOBILE ──── */
(function () {
    if (window.innerWidth > 768) return;
    var cover = document.getElementById('menuCover');
    if (!cover) return;

    cover.innerHTML =
        '<div class="mc-corner mc-tl"></div>' +
        '<div class="mc-corner mc-tr"></div>' +
        '<div class="mc-corner mc-bl"></div>' +
        '<div class="mc-corner mc-br"></div>' +
        '<span class="mc-label">✦ &nbsp; Restaurant &nbsp; ✦</span>' +
        '<svg class="mc-tree" viewBox="0 0 60 82" fill="none" xmlns="http://www.w3.org/2000/svg">' +
            '<rect x="1" y="1" width="58" height="80" rx="29" stroke="#c9a86c" stroke-opacity=".45" stroke-width="1"/>' +
            '<line x1="30" y1="70" x2="30" y2="26" stroke="#c9a86c" stroke-opacity=".6" stroke-width="1.2"/>' +
            '<line x1="30" y1="50" x2="16" y2="38" stroke="#c9a86c" stroke-opacity=".5" stroke-width="1"/>' +
            '<line x1="30" y1="43" x2="19" y2="33" stroke="#c9a86c" stroke-opacity=".4" stroke-width=".9"/>' +
            '<line x1="30" y1="36" x2="22" y2="28" stroke="#c9a86c" stroke-opacity=".35" stroke-width=".8"/>' +
            '<line x1="30" y1="50" x2="44" y2="38" stroke="#c9a86c" stroke-opacity=".5" stroke-width="1"/>' +
            '<line x1="30" y1="43" x2="41" y2="33" stroke="#c9a86c" stroke-opacity=".4" stroke-width=".9"/>' +
            '<line x1="30" y1="36" x2="38" y2="28" stroke="#c9a86c" stroke-opacity=".35" stroke-width=".8"/>' +
            '<ellipse cx="30" cy="72" rx="6" ry="2" fill="#c9a86c" fill-opacity=".2"/>' +
        '</svg>' +
        '<div class="menu-cover-title"><em>Le Clos</em><br>Saint-Jacques</div>' +
        '<div class="mc-divider">— &nbsp; ✦ &nbsp; —</div>' +
        '<div class="menu-cover-sub">Cuisine de saison · Printemps 2026</div>' +
        '<div class="menu-cover-cta">Ouvrir la carte →</div>';
})();

/* ──── PARALLAXE MOBILE ──── */
(function() {
    if (window.innerWidth > 768) return;

    var bgs = document.querySelectorAll('#histoire .prlx-bg, #carte .prlx-bg, #nos-plats .prlx-bg, #ambiance .prlx-bg, #avis .prlx-bg, #contact .prlx-bg');

    function update() {
        var vh = window.innerHeight;
        bgs.forEach(function(bg) {
            var section = bg.parentElement;
            var rect    = section.getBoundingClientRect();
            var progress = -rect.top / (rect.height + vh);
            var shift = progress * section.offsetHeight * 0.35;
            bg.style.transform = 'translateY(' + shift.toFixed(1) + 'px)';
        });
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
})();

/* ──── CAROUSEL CIRCULAIRE AMBIANCE ──── */
(function() {
    if (window.innerWidth > 768) return;
    var scene = document.getElementById('ambianceScene');
    if (!scene) return;
    var angle = 0;
    var step  = 360 / 5;
    setInterval(function() {
        angle -= step;
        scene.style.transform = 'rotateY(' + angle + 'deg)';
    }, 2800);
})();

/* ──── CAROUSEL PLATS PHARES (desktop) ──── */
(function () {
    if (window.innerWidth <= 768) return;

    var wrapper = document.getElementById('platsWrapper');
    if (!wrapper) return;

    var slides   = Array.prototype.slice.call(wrapper.querySelectorAll('.plat-slide'));
    var perPage  = 3;
    var pages    = Math.ceil(slides.length / perPage);
    var current  = 0;

    /* Injecter le viewport */
    var viewport = document.createElement('div');
    viewport.className = 'plats-viewport';
    wrapper.parentNode.insertBefore(viewport, wrapper);
    viewport.appendChild(wrapper);

    /* Wrap global */
    var wrap = document.createElement('div');
    wrap.className = 'plats-carousel-wrap';
    viewport.parentNode.insertBefore(wrap, viewport);
    wrap.appendChild(viewport);

    /* Navigation */
    var nav     = document.createElement('div');
    nav.className = 'plats-nav';

    var btnPrev = document.createElement('button');
    btnPrev.className = 'plats-btn'; btnPrev.innerHTML = '←'; btnPrev.disabled = true;
    var btnNext = document.createElement('button');
    btnNext.className = 'plats-btn'; btnNext.innerHTML = '→';

    var dotsWrap = document.createElement('div');
    dotsWrap.className = 'plats-dots';
    for (var i = 0; i < pages; i++) {
        (function (idx) {
            var d = document.createElement('button');
            d.className = 'plats-dot' + (idx === 0 ? ' active' : '');
            d.addEventListener('click', function () { goTo(idx); });
            dotsWrap.appendChild(d);
        })(i);
    }

    nav.appendChild(btnPrev);
    nav.appendChild(dotsWrap);
    nav.appendChild(btnNext);
    wrap.appendChild(nav);

    function goTo(page) {
        current = page;
        wrapper.style.transform = 'translateX(-' + (current * viewport.offsetWidth) + 'px)';
        btnPrev.disabled = current === 0;
        btnNext.disabled = current === pages - 1;
        var dotEls = dotsWrap.querySelectorAll('.plats-dot');
        dotEls.forEach(function (d, i) { d.classList.toggle('active', i === current); });
    }

    btnPrev.addEventListener('click', function () { if (current > 0) goTo(current - 1); });
    btnNext.addEventListener('click', function () { if (current < pages - 1) goTo(current + 1); });
})();

/* ──── AVIS CAROUSEL INFINI (mobile) ──── */
(function () {
    if (window.innerWidth > 768) return;
    var grid = document.querySelector('#avis .avis-grid');
    if (!grid) return;

    var AVIS = [
        { initials:'MF', name:'Marie F.',   source:'Google · Table de fête en famille',
          text:'« Une expérience hors du temps. On sent que chaque plat a une histoire, un territoire. La truite de rivière était absolument renversante. »' },
        { initials:'PL', name:'Pierre L.',  source:'TripAdvisor · Dîner romantique',
          text:'« Le Clos, c\'est ce que la gastronomie devrait être partout. Intime, sincère. Le risotto à l\'encre et les Saint-Jacques sont à tomber. »' },
        { initials:'CB', name:'Claire B.',  source:'Google · Cliente fidèle depuis 2019',
          text:'« La salle, le silence autour, l\'assiette — tout est cohérent. On revient pour la troisième fois et la magie est intacte. »' },
        { initials:'SB', name:'Sophie B.',  source:'TripAdvisor · Week-end gastronomique',
          text:'« Le chef a une façon de sublimer les produits simples qui est rare. Un repas qui reste en mémoire longtemps après la dernière bouchée. »' },
        { initials:'TM', name:'Thomas M.',  source:'Google · Anniversaire de mariage',
          text:'« Cadre magnifique, service discret et attentionné. La carte des vins est une invitation au voyage. Nous reviendrons sans hésitation. »' }
    ];

    function makeCard(a) {
        var el = document.createElement('div');
        el.className = 'avis-c-card';
        el.innerHTML =
            '<div class="avis-c-stars">★★★★★</div>' +
            '<p class="avis-c-text">' + a.text + '</p>' +
            '<div class="avis-c-author">' +
                '<div class="avis-c-avatar">' + a.initials + '</div>' +
                '<div>' +
                    '<div class="avis-c-name">' + a.name + '</div>' +
                    '<div class="avis-c-source">' + a.source + '</div>' +
                '</div>' +
            '</div>';
        return el;
    }

    var carousel = document.createElement('div');
    carousel.className = 'avis-carousel';
    var track = document.createElement('div');
    track.className = 'avis-track';

    /* Dupliquer pour la boucle infinie */
    [0, 1].forEach(function () {
        AVIS.forEach(function (a) { track.appendChild(makeCard(a)); });
    });

    carousel.appendChild(track);
    grid.style.display = 'none';
    grid.parentNode.insertBefore(carousel, grid.nextSibling);
})();

/* ──── PLATS STICKY CARDS (mobile) ──── */
(function () {
    if (window.innerWidth > 768) return;
    var wrapper = document.getElementById('platsWrapper');
    if (!wrapper) return;

    var PLATS = [
        { cat:'Entrée signature',      title:'Foie gras mi-cuit maison',        desc:'Foie gras du Périgord, chutney de figues, brioche toastée, fleur de sel',           img:'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&q=80' },
        { cat:'Poissons & Crustacés', title:'Saint-Jacques poêlées',            desc:'Noix de Saint-Jacques, velouté de topinambour, huile de truffe noire',             img:'https://images.unsplash.com/photo-1559847844-5315695dadae?w=800&q=80' },
        { cat:'Pièce maîtresse',       title:'Filet de bœuf Limousin',          desc:'Bœuf Limousin Label Rouge, jus corsé poivre de Kampot, gratin dauphinois',         img:'https://images.unsplash.com/photo-1529694157872-4e0c0f3b238b?w=800&q=80' },
        { cat:'Dessert signature',     title:'Soufflé au Grand Marnier',         desc:'Soufflé chaud, crème anglaise vanille Bourbon, zestes d\'orange confite',           img:'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80' }
    ];

    /* masquer les slides desktop */
    wrapper.querySelectorAll('.plat-slide').forEach(function (el) { el.style.display = 'none'; });

    var container = document.createElement('div');
    container.className = 'cards-parallax';

    PLATS.forEach(function (d) {
        var item = document.createElement('div');
        item.className = 'cp-item';
        item.innerHTML =
            '<div class="cp-card">' +
                '<div class="cp-bg"><img src="' + d.img + '" alt="' + d.title + '" loading="lazy"></div>' +
                '<div class="cp-overlay"></div>' +
                '<div class="cp-content">' +
                    '<span class="cp-cat">' + d.cat + '</span>' +
                    '<h3 class="cp-title">' + d.title + '</h3>' +
                    '<p class="cp-desc">' + d.desc + '</p>' +
                '</div>' +
            '</div>';
        container.appendChild(item);
    });

    wrapper.appendChild(container);
})();

/* ──── CARTE LEAFLET (Nous trouver) ──── */
(function () {
    var el = document.getElementById('mapLeaflet');
    if (!el || typeof L === 'undefined') return;

    var lat = 46.1989, lng = 4.7198;

    var map = L.map('mapLeaflet', {
        center: [lat, lng],
        zoom: 14,
        scrollWheelZoom: false
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions" target="_blank">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(map);

    var icon = L.divIcon({
        className: '',
        html: '<div class="map-pin-wrap"><span class="map-pin-glyph">✦</span></div>',
        iconSize: [46, 46],
        iconAnchor: [23, 23],
        popupAnchor: [0, -28]
    });

    L.marker([lat, lng], { icon: icon })
        .addTo(map)
        .bindPopup(
            '<strong>Le Clos Saint-Jacques</strong>' +
            '3 chemin du Moulin<br>71570 La Chapelle-de-Guinchay',
            { maxWidth: 210, closeButton: false }
        )
        .openPopup();
})();

/* Formulaire réservation */
function handleReservation(e) {
    e.preventDefault();
    var btn = e.target.querySelector('button[type="submit"]');
    btn.textContent = 'Demande envoyée ✓';
    btn.style.background = 'var(--ac2)';
    btn.disabled = true;
    return false;
}
