/* FORMA STUDIO — shared behaviour. Fictional demonstration content. */
(function () {
  'use strict';
  /* Local images: assets/images/<name>-<width>.webp  (available widths listed in IMGS) */
  var IMGS = {"hero-residence": [640, 1200, 1800, 2200], "solstice-residence": [640, 1200, 1800], "casa-terra": [640, 1200, 1600], "atelier-house": [640, 1200, 1600], "horizon-retreat": [640, 1200, 1800], "monolith-house": [640, 1200, 1800, 2200], "courtyard-residence": [640, 1200, 1600], "stillwater-pavilion": [640, 1200, 1600], "form-house": [640, 1200], "interior-timber-living": [640, 1200, 1600], "studio-interior": [640, 1200, 1800], "interior-neutral-living": [640, 1200, 1600], "team-alexander": [640, 900], "team-olivia": [640, 900], "team-daniel": [640, 900], "team-sophia": [640, 900]};
  var ALT = {
    'hero-residence': 'Contemporary white residence with a timber-lined soffit above a long swimming pool',
    'solstice-residence': 'Three-storey white villa with a glazed rooftop terrace beside a turquoise pool',
    'casa-terra': 'Dark timber-clad house glowing at dusk beneath a mature tree',
    'atelier-house': 'Spacious living room with leather armchairs, oak floors and a long timber window band',
    'horizon-retreat': 'Cliffside resort pool with palms and parasols above the ocean',
    'monolith-house': 'Two-storey white house with a terrace and swimming pool',
    'courtyard-residence': 'Timber and black-clad house with a screened entrance courtyard',
    'stillwater-pavilion': 'Low white pavilion with a glazed living space beside a turquoise pool',
    'form-house': 'Open-plan dining room with a black steel stair, concrete wall and timber floor',
    'interior-timber-living': 'Living room with a timber feature wall, grey sofa and open kitchen',
    'studio-interior': 'Bright living room with tall windows, a leather sofa and a framed gallery wall',
    'interior-neutral-living': 'Calm neutral living room with an L-shaped sofa and natural textures'
  };
  var U = function (name, w) {
    var ws = IMGS[name], pick = ws[ws.length - 1];
    for (var i = 0; i < ws.length; i++) { if (ws[i] >= (w || 1600)) { pick = ws[i]; break; } }
    return 'assets/images/' + name + '-' + pick + '.webp';
  };
  var SS = function (name) { return IMGS[name].map(function (w) { return 'assets/images/' + name + '-' + w + '.webp ' + w + 'w'; }).join(', '); };

  /* ---------- Project data (single source for home, listing, detail) ---------- */
  var P = [
    { slug:'solstice', name:'The Solstice Residence', loc:'Dubai, UAE', cat:'Residential Architecture', tags:['residential'], year:2025, area:'480 m²', img:'solstice-residence', gal:['hero-residence', 'interior-timber-living', 'stillwater-pavilion'], size:'wide',
      intro:'A private villa on the Dubai coastline, organised around the movement of the sun across a single day.',
      concept:'The house is a series of board-marked concrete planes that slide past one another, leaving slots for light to reach deep into the plan. Each room is positioned to receive the sun at the hour it is most used.',
      challenge:'Strong direct sun and heat make large glazed façades difficult. The client wanted openness to the water without a house that depends on constant cooling.',
      solution:'Deep cantilevered roofs shade the glass, while a reflecting pool cools the air before it enters the living spaces. Timber soffits and warm lighting soften the concrete after dusk.',
      mats:[['Board-marked concrete','Poured in situ, cedar formwork'],['Oiled oak','Ceilings and joinery'],['Black steel','Slim glazing frames'],['Honed limestone','Terraces and steps']],
      status:'Completed' },
    { slug:'casa-terra', name:'Casa Terra', loc:'Lisbon, Portugal', cat:'Private Residence', tags:['residential','interior'], year:2024, area:'310 m²', img:'casa-terra', gal:['interior-timber-living', 'studio-interior', 'interior-neutral-living'], size:'narrow',
      intro:'A family home in Lisbon built from pigmented earth, stone and cork.',
      concept:'Casa Terra borrows from vernacular Portuguese building: thick walls, small openings to the street and a generous garden room at the centre.',
      challenge:'The plot is narrow and overlooked on three sides, yet the family wanted daylight and privacy in equal measure.',
      solution:'A walled courtyard becomes the heart of the plan, with every principal room opening inward while the street façade stays quiet and solid.',
      mats:[['Rammed earth','Tinted with local ochre'],['Cork','Floors and wall linings'],['Lisbon limestone','Thresholds and bench'],['Chestnut','Doors and shutters']],
      status:'Completed' },
    { slug:'atelier-house', name:'The Atelier House', loc:'London, UK', cat:'Interior Architecture', tags:['interior','residential'], year:2024, area:'260 m²', img:'atelier-house', gal:['interior-neutral-living', 'studio-interior', 'form-house'], size:'narrow',
      intro:'The interior renovation of a Victorian townhouse for an artist and her studio.',
      concept:'A continuous plaster surface wraps walls, ceilings and joinery so the rooms read as one sculpted volume rather than a collection of furniture.',
      challenge:'The original plan was divided into small rooms with little natural light and no relationship to the garden.',
      solution:'Internal walls were opened and replaced by shelving and sliding panels, allowing the studio, kitchen and living room to merge or separate as needed.',
      mats:[['Lime plaster','Hand-trowelled, warm sand tone'],['Walnut','Joinery and doors'],['Travertine','Fireplace and floor inlay'],['Bronze','Handles and light fittings']],
      status:'Completed' },
    { slug:'horizon-retreat', name:'Horizon Retreat', loc:'Bali, Indonesia', cat:'Hospitality Architecture', tags:['hospitality'], year:2025, area:'1,850 m²', img:'horizon-retreat', gal:['stillwater-pavilion', 'atelier-house', 'studio-interior'], size:'wide',
      intro:'Twelve private villas set along a ridge above the Indian Ocean.',
      concept:'Each villa is a low pavilion that follows the contour of the land, so the retreat reads as a quiet extension of the hillside rather than a resort.',
      challenge:'Steep terrain, heavy seasonal rain and a requirement to retain the existing tree canopy limited the buildable area.',
      solution:'Raised timber platforms and deep eaves keep the ground undisturbed and the interiors dry, while open-sided living rooms draw in the sea breeze.',
      mats:[['Volcanic stone','Walls and plunge pools'],['Ironwood','Decks and structure'],['Thatch','Roof finish'],['Handmade clay tile','Bathroom surfaces']],
      status:'Completed' },
    { slug:'monolith-house', name:'Monolith House', loc:'Copenhagen, Denmark', cat:'Residential Architecture', tags:['residential'], year:2023, area:'390 m²', img:'monolith-house', gal:['hero-residence', 'form-house', 'interior-timber-living'], size:'wide',
      intro:'A single concrete volume carved to reveal a courtyard and a rooftop garden.',
      concept:'Cut from one mass, the house relies on proportion and shadow rather than ornament. Openings are placed where the day demands them.',
      challenge:'Danish winter light is low and short; the plan had to capture every available hour of it.',
      solution:'A tall south-facing atrium and pale interior surfaces carry light deep into the house, while the thick envelope keeps energy use low.',
      mats:[['Pale concrete','Structure and finish'],['Smoked oak','Floors'],['Brushed steel','Stairs and balustrades'],['Wool','Acoustic wall panels']],
      status:'Completed' },
    { slug:'courtyard-residence', name:'The Courtyard Residence', loc:'Karachi, Pakistan', cat:'Private Residence', tags:['residential'], year:2024, area:'520 m²', img:'courtyard-residence', gal:['form-house', 'interior-timber-living', 'monolith-house'], size:'narrow',
      intro:'A contemporary family house built around a shaded central courtyard.',
      concept:'The courtyard house is a proven answer to a hot, humid coastal climate. Here it is reinterpreted with deep colonnades, perforated screens and a water channel.',
      challenge:'Multiple generations share the home and need both togetherness and privacy, within a dense urban plot.',
      solution:'Each wing opens onto the courtyard but is acoustically separated from the next, and a rooftop terrace gives the family a shared outdoor room above the street.',
      mats:[['Exposed concrete','Frame and floors'],['Jali brick screens','Cross-ventilation and shade'],['Marble chips','Terrace terrazzo'],['Teak','Doors and ceilings']],
      status:'Completed' },
    { slug:'stillwater-pavilion', name:'Stillwater Pavilion', loc:'Lake Geneva, Switzerland', cat:'Hospitality Architecture', tags:['hospitality'], year:2023, area:'740 m²', img:'stillwater-pavilion', gal:['hero-residence', 'atelier-house', 'interior-timber-living'], size:'narrow',
      intro:'A lakeside spa and dining pavilion open to the water on three sides.',
      concept:'A roof plane floats above a glass perimeter so that guests experience weather, water and light rather than a sealed interior.',
      challenge:'The shoreline is protected, so the building had to rest lightly and be fully reversible.',
      solution:'The pavilion sits on slim steel piers with a prefabricated timber roof, assembled on site in nine days.',
      mats:[['Glulam timber','Roof structure'],['Low-iron glass','Full-height glazing'],['Slate','Spa floors'],['Linen','Curtains and upholstery']],
      status:'Completed' },
    { slug:'form-house', name:'The Form House', loc:'Melbourne, Australia', cat:'Commercial Design', tags:['commercial'], year:2022, area:'1,120 m²', img:'form-house', gal:['courtyard-residence', 'studio-interior', 'interior-neutral-living'], size:'wide',
      intro:'A converted warehouse that now houses a design practice, a gallery and a café.',
      concept:'The original brick shell is kept intact. New elements are inserted as freestanding objects so old and new remain clearly distinguishable.',
      challenge:'The building needed three public programmes and a quiet working floor without compromising the character of the hall.',
      solution:'A mezzanine of steel and oak holds the studio, leaving the full-height volume below open for exhibitions and daily use.',
      mats:[['Reclaimed brick','Existing walls'],['Blackened steel','Mezzanine frame'],['Oak','Floors and furniture'],['Polished concrete','Ground floor']],
      status:'Completed' }
  ];
    window.FORMA = { U: U, P: P };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };
  var fig = function (name, alt, ar, w, lazy) {
    var sizes = ar === 'ar-w' ? '100vw' : '(max-width:1023px) 100vw, 50vw';
    return '<div class="img ' + ar + '"><img src="' + U(name, w || 1400) + '" srcset="' + SS(name) + '" sizes="' + sizes + '" alt="' + esc(alt) + '"' + (lazy === false ? '' : ' loading="lazy"') + ' decoding="async"></div>';
  };
  window.FORMA.fig = fig;

  /* ---------- Shared header & footer ---------- */
  var links = [['index.html','Home'],['about.html','About'],['projects.html','Projects'],['services.html','Services'],['contact.html','Contact']];
  var page = (location.pathname.split('/').pop() || 'index.html');
  var cur = page === 'project-detail.html' ? 'projects.html' : page;
  var hasHero = document.body.hasAttribute('data-hero');

  var logo = function (a) { return '<a class="logo" href="index.html" aria-label="FORMA Studio — home"><b>FORMA</b><i>Studio</i></a>'; };
  var hdr = $('#site-header');
  if (hdr) {
    hdr.outerHTML = '<a class="skip" href="#main">Skip to content</a><header class="hdr' + (hasHero ? '' : ' solid') + '" id="hdr"><div class="wrap">' + logo() +
      '<button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><span></span><span></span></button>' +
      '<nav class="nav" id="nav" aria-label="Primary"><ul>' + links.map(function (l) {
        return '<li><a href="' + l[0] + '"' + (l[0] === cur ? ' aria-current="page"' : '') + '>' + l[1] + '</a></li>'; }).join('') + '</ul></nav></div></header>';
  }
  var ftr = $('#site-footer');
  if (ftr) {
    ftr.outerHTML = '<footer class="ftr"><div class="wrap"><div class="ftr-grid"><div>' + logo() +
      '<p>Architecture shaped by light, material, and meaning. A fictional studio created for demonstration purposes.</p></div>' +
      '<div><h4>Studio</h4><ul>' + links.map(function (l) { return '<li><a href="' + l[0] + '">' + l[1] + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h4>Services</h4><ul><li><a href="services.html#architectural">Architectural Design</a></li><li><a href="services.html#interior">Interior Architecture</a></li><li><a href="services.html#residential">Residential Design</a></li><li><a href="services.html#commercial">Commercial Design</a></li><li><a href="services.html#consulting">Spatial Consulting</a></li></ul></div>' +
      '<div><h4>Contact</h4><ul><li><a href="mailto:hello@formastudio.example">hello@formastudio.example</a></li><li>Dubai · London · Worldwide</li>' +
      '<li><a href="https://www.instagram.com/" rel="noopener" target="_blank">Instagram</a></li><li><a href="https://www.linkedin.com/" rel="noopener" target="_blank">LinkedIn</a></li><li><a href="https://www.pinterest.com/" rel="noopener" target="_blank">Pinterest</a></li></ul></div></div>' +
      '<div class="ftr-base"><span>© <span id="yr"></span> FORMA Studio. Fictional demonstration content.</span><span>Photography via Unsplash.</span></div></div></footer>' +
      '<button class="totop" aria-label="Back to top">↑</button>';
    $('#yr').textContent = new Date().getFullYear();
  }

  /* ---------- Header state, menu, back to top ---------- */
  var h = $('#hdr'), burger = $('.burger'), top = $('.totop');
  function onScroll() {
    var y = window.scrollY;
    if (h && hasHero) h.classList.toggle('solid', y > 60 && !document.body.classList.contains('menu-open'));
    if (top) top.classList.toggle('show', y > 900);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (hasHero) onScroll();
  }
  if (burger) {
    burger.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    $$('.nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    window.addEventListener('resize', function () { if (innerWidth > 767) setMenu(false); });
  }
  if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0 }); });

  /* ---------- Projects: listing, home selection ---------- */
  var cardHTML = function (p, cls) {
    return '<article class="card ' + (cls || '') + '" data-tags="' + p.tags.join(' ') + '"><a href="project-detail.html?p=' + p.slug + '">' +
      fig(p.img, p.name + ' — ' + ALT[p.img], p.size === 'narrow' ? 'ar-p' : 'ar-l', 1400) +
      '<h3>' + p.name + '</h3><div class="row"><span>' + p.cat + '</span><span>' + p.loc + ' · ' + p.year + '</span></div></a></article>';
  };
  var grid = $('#project-grid');
  if (grid) {
    /* editorial rhythm: wide + narrow pairs */
    grid.innerHTML = P.map(function (p) { return cardHTML(p, p.size); }).join('');
    var fb = $$('.filters button'), cards = $$('.card', grid), status = $('#filter-status');
    fb.forEach(function (b) {
      b.addEventListener('click', function () {
        fb.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        var f = b.dataset.filter, n = 0;
        cards.forEach(function (c) {
          var show = f === 'all' || c.dataset.tags.split(' ').indexOf(f) > -1;
          if (show) { n++; c.classList.remove('gone'); requestAnimationFrame(function () { c.classList.remove('hide'); }); }
          else { c.classList.add('hide'); setTimeout(function () { if (c.classList.contains('hide')) c.classList.add('gone'); }, 450); }
        });
        status.textContent = 'Showing ' + n + ' project' + (n === 1 ? '' : 's');
      });
    });
  }
  var works = $('#home-works');
  if (works) {
    works.innerHTML = ['solstice','casa-terra','atelier-house','horizon-retreat'].map(function (s, i) {
      var p = P.filter(function (x) { return x.slug === s; })[0];
      var ar = (i === 0 || i === 3) ? 'ar-l' : 'ar-p';
      return '<article class="work" data-reveal><a href="project-detail.html?p=' + p.slug + '">' + fig(p.img, p.name + ' — ' + ALT[p.img], ar, 1600, i > 0) +
        '<h3 class="d3">' + p.name + '</h3><div class="row"><span>' + p.cat + '</span><span>' + p.loc.split(',')[0] + ' · ' + p.year + '</span></div><span class="ulink view">View project</span></a></article>';
    }).join('');
  }

  /* ---------- Project detail ---------- */
  var det = $('#detail');
  if (det) {
    var slug = new URLSearchParams(location.search).get('p') || 'solstice';
    var i = P.map(function (x) { return x.slug; }).indexOf(slug); if (i < 0) i = 0;
    var p = P[i], prev = P[(i + P.length - 1) % P.length], next = P[(i + 1) % P.length];
    document.title = p.name + ' — ' + p.cat + ' | FORMA Studio';
    var md = $('meta[name="description"]'); if (md) md.content = p.intro;
    var hi = $('#d-hero-img'); hi.src = U(p.img, 1800); hi.srcset = SS(p.img); hi.sizes = '100vw'; hi.alt = p.name + ' — ' + ALT[p.img];
    $('#d-cat').textContent = p.cat; $('#d-name').textContent = p.name; $('#d-loc').textContent = p.loc;
    $('#d-intro').textContent = p.intro; $('#d-concept').textContent = p.concept;
    $('#d-challenge').textContent = p.challenge; $('#d-solution').textContent = p.solution;
    $('#d-specs').innerHTML = [['Location',p.loc],['Category',p.cat],['Year',p.year],['Area',p.area]].map(function (s) { return '<div><dt>' + s[0] + '</dt><dd>' + s[1] + '</dd></div>'; }).join('');
    $('#d-mats').innerHTML = p.mats.map(function (m) { return '<li>' + m[0] + '<small>' + m[1] + '</small></li>'; }).join('');
    $('#d-g1').innerHTML = fig(p.gal[0], p.name + ' — ' + ALT[p.gal[0]], 'ar-w', 1800);
    $('#d-g2').innerHTML = fig(p.gal[1], p.name + ' — ' + ALT[p.gal[1]], 'ar-p', 1200);
    $('#d-g3').innerHTML = fig(p.gal[2], p.name + ' — ' + ALT[p.gal[2]], 'ar-p', 1200);
    $('#d-prev').href = 'project-detail.html?p=' + prev.slug; $('#d-prev .nm').textContent = prev.name;
    $('#d-next').href = 'project-detail.html?p=' + next.slug; $('#d-next .nm').textContent = next.name;
  }

  /* ---------- Contact form (demonstration only) ---------- */
  var form = $('#inquiry');
  if (form) {
    var rules = {
      name: function (v) { return v.trim().length >= 2 ? '' : 'Enter your full name.'; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email address, like name@example.com.'; },
      phone: function (v) { return !v || /^[+()\d\s-]{7,20}$/.test(v) ? '' : 'Use digits, spaces, + or - only.'; },
      type: function (v) { return v ? '' : 'Choose a project type.'; },
      budget: function (v) { return v ? '' : 'Choose an approximate budget.'; },
      location: function (v) { return v.trim() ? '' : 'Tell us where the project is.'; },
      message: function (v) { return v.trim().length >= 20 ? '' : 'Describe the project in at least 20 characters.'; }
    };
    var check = function (el) {
      var m = rules[el.name](el.value), e = $('#' + el.id + '-err');
      el.setAttribute('aria-invalid', m ? 'true' : 'false'); e.textContent = m; return !m;
    };
    $$('input,select,textarea', form).forEach(function (el) {
      el.addEventListener('blur', function () { check(el); });
      el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true') check(el); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = $$('input,select,textarea', form).filter(function (el) { return !check(el); });
      var out = $('#form-result');
      if (bad.length) { bad[0].focus(); out.hidden = true; return; }
      var d = new FormData(form);
      var body = 'Name: ' + d.get('name') + '\nEmail: ' + d.get('email') + '\nPhone: ' + (d.get('phone') || '-') + '\nProject type: ' + d.get('type') + '\nBudget: ' + d.get('budget') + '\nLocation: ' + d.get('location') + '\n\n' + d.get('message');
      $('#mailto').href = 'mailto:hello@formastudio.example?subject=' + encodeURIComponent('Project inquiry — ' + d.get('type')) + '&body=' + encodeURIComponent(body);
      out.hidden = false; out.focus(); out.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* ---------- Images: fallback + reveal ---------- */
  document.addEventListener('error', function (e) {
    if (e.target.tagName === 'IMG' && e.target.parentNode.classList.contains('img')) e.target.parentNode.classList.add('broken');
  }, true);
  /* Reveal on scroll. Clip-path-masked images are observed through their parent,
     because an element clipped to zero area never reports as intersecting. */
  $$('.work .img, .team .img').forEach(function (el) { el.setAttribute('data-reveal-img', ''); });
  var txt = $$('[data-reveal]'), imgs = $$('[data-reveal-img]');
  if ('IntersectionObserver' in window) {
    var opts = { threshold: .12, rootMargin: '0px 0px -6% 0px' };
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, opts);
    txt.forEach(function (el) { io.observe(el); });
    var hosts = new Map();
    imgs.forEach(function (el) { var h = el.parentElement; hosts.set(h, (hosts.get(h) || []).concat(el)); });
    var io2 = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { hosts.get(x.target).forEach(function (el) { el.classList.add('in'); }); io2.unobserve(x.target); } });
    }, opts);
    hosts.forEach(function (_, h) { io2.observe(h); });
  } else { txt.concat(imgs).forEach(function (el) { el.classList.add('in'); }); }
})();
