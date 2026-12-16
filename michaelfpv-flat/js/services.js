(function () {
  var S = SITE;

  /* six services, three to a row. Click a card for the full description. */
  
  
  var VID = { commercial: 'btsbc', 'real-estate': 'svcre', weddings: 'wedding', fpv: ['gnd1'] };
  var grid = document.getElementById('svcGrid');
  grid.className = 'svc-list';
  grid.innerHTML = S.services.map(function (s, i) {
    return '<article class="sv rv" id="' + s.slug + '"><div class="sv-h"><span class="sc-n">' + s.n + '</span><h3 class="display">' + V.esc(s.title) + '</h3>' + [].concat(VID[s.slug] || []).map(function (c) { return '<div class="sv-v">' + V.media({ clip: c, mode: 'auto', alt: s.title }) + '</div>'; }).join('') + '</div>' +
      '<div class="sv-b"><p class="sv-short">' + V.esc(s.short) + '</p><p class="sv-d">' + V.esc(s.desc) + '</p>' +
      '<p class="lbl">What you receive</p><ul>' + s.receive.map(function (r) { return '<li>' + V.esc(r) + '</li>'; }).join('') + '</ul>' +
      '<a class="btn btn--accent" href="contact.html?service=' + s.slug + '">Get a quote</a></div></article>';
  }).join('');
  if (location.hash) { setTimeout(function () { var hh = location.hash.slice(1); if (hh === 'broadcast') hh = 'commercial'; var el = document.getElementById(hh); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 300); }

  var hm = S.media.how;
  document.getElementById('howMedia').innerHTML = hm.stream ? V.media({ clip: 'how', mode: 'auto' }) : '<div class="media" style="aspect-ratio:9/16"><img src="' + V.poster('how') + '" alt="' + V.esc(hm.alt) + '" width="665" height="1182" loading="lazy" decoding="async"></div>';
  document.getElementById('steps').innerHTML = S.bts.chapters.map(function (c) {
    return '<div class="step rv"><span class="n">' + c.n + '</span><h3>' + c.t + '</h3><p>' + c.d + '</p></div>';
  }).join('');
  document.getElementById('incl').innerHTML = S.includes.map(function (x) { return '<li class="glass">' + V.esc(x) + '</li>'; }).join('');
  document.getElementById('ways').innerHTML = S.ways.map(function (w, i) {
    return '<article class="way rv" style="--d:' + (i * 0.08) + 's"><span class="n">' + w.n + '</span><h3>' + V.esc(w.t) + '</h3><p>' + V.esc(w.d) + '</p><span class="best">' + V.esc(w.best) + '</span>' +
      '<a class="link" href="contact.html?service=' + w.svc + '">Start here <span aria-hidden="true">&rarr;</span></a></article>';
  }).join('');
  V.initAll(document);
})();
