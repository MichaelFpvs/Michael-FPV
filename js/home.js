(function () {
  var S = SITE, byslug = function (s) { return S.projects.filter(function (x) { return x.slug === s; })[0]; };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };

  /* Recent work: two real films from the portfolio, then Commercial and Weddings slots.
     To fill a slot later, replace its { soon } entry with { slug: 'your-project-slug' }. */
  var RECENT = [{ slug: 'forever-golden-hour' }, { slug: 'midnight-grid' }];
  function cap(label, title) { return '<div class="rc-cap"><span>' + V.esc(label) + '</span><h3 class="display">' + V.esc(title) + '</h3></div>'; }
  /* typographic services index; poster reveals on hover */
  var HOMECARDS = [{ slug: 'real-estate', clip: 'btsfly', name: 'Real Estate Fly-Through' }, { slug: 'commercial', clip: 'btsbc', name: 'Commercial and Broadcast' }, { slug: 'weddings', clip: 'btswed', name: 'Weddings' }];
  document.getElementById('svcCards').innerHTML = HOMECARDS.map(function (hc, i) {
    var s = S.services.filter(function (x) { return x.slug === hc.slug; })[0];
    return '<article class="nc rv" style="--d:' + (i * 0.08) + 's"><div class="nc-media">' + V.media({ clip: hc.clip, mode: 'auto', ar: '9/16', alt: hc.name + ', behind the scenes' }) + '<span class="nc-bts">Behind the scenes</span></div>' +
      '<div class="nc-body"><span class="nc-n">0' + (i + 1) + '</span><h3 class="display">' + V.esc(hc.name) + '</h3><p>' + V.esc(s.short) + '</p>' +
      '<details><summary>What is included</summary><ul>' + s.receive.map(function (r) { return '<li>' + V.esc(r) + '</li>'; }).join('') + '</ul></details>' +
      '<div class="nc-links"><a href="services.html#' + s.slug + '">Learn more</a><a href="contact.html?service=' + s.slug + '">Get a quote</a></div></div></article>';
  }).join('');

  /* credentials band: the trust facts, big and early */
  var CHK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>';
  document.getElementById('creds').innerHTML = S.stats.map(function (x, i) {
    return '<div class="cred cred-n rv" style="--d:.' + i + 's"><b data-count="' + x.n + '" data-suffix="' + x.suffix + '">0</b><span>' + V.esc(x.label) + '</span></div>';
  }).join('') + S.badges.map(function (x, i) {
    return '<div class="cred cred-b rv" style="--d:.' + (i + 2) + 's"><i class="chk">' + CHK + '</i><b>' + V.esc(x.t) + '</b><span>' + V.esc(x.s) + '</span></div>';
  }).join('');
  var rc = document.getElementById('reach');
  if (rc) rc.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg><span>' + V.esc(S.reach) + '</span>';
  V.initCounters();
  document.getElementById('proof').innerHTML = S.proof.map(function (x) { return '<li class="glass">' + V.esc(x) + '</li>'; }).join('');
  var m = document.querySelector('[data-mail]'); if (m) m.href = 'mailto:' + S.email;
  V.initAll(document);
})();
