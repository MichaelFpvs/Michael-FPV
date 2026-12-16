(function () {
  var S = SITE, B = S.bts, esc = V.esc;
  /* four film slots: all 16:9, autoplay when seen, click to open large with sound */
  document.getElementById('onsetGrid').innerHTML = B.clips.map(function (c, i) {
    return '<button class="cl rv" data-i="' + i + '" aria-label="Open: ' + esc(c.title) + '">' +
      V.media({ clip: c.clip, mode: 'auto', ar: '16/9', alt: c.title }) +
      '<div class="cap"><span class="tg">' + V.pad2(i + 1) + ' · ' + esc(c.tag) + '</span><h3>' + esc(c.title) + '</h3><p>' + esc(c.caption) + '</p></div></button>';
  }).join('');
  document.getElementById('onsetGrid').addEventListener('click', function (e) {
    var t = e.target.closest('.cl'); if (!t) return; var c = B.clips[+t.dataset.i];
    V.openVideo({ clip: c.clip, title: c.title, caption: c.caption, trigger: t });
  });
  document.getElementById('vbtsMedia').innerHTML = V.media({ clip: 'btsv', mode: 'auto', ar: '9/16', alt: 'Behind the scenes' });
  /* fleet: one aircraft per row, picture on a smooth orange panel */
  document.getElementById('fleetList').innerHTML = B.fleet.map(function (f) {
    return '<li class="dr rv"><div class="dr-img"><img src="assets/img/drones/' + f.img + '.webp" alt="' + esc(f.name) + ' drone" loading="lazy" decoding="async"><span class="dr-n">' + f.n + '</span></div>' +
      '<div class="dr-txt"><span class="fl-n">' + esc(f.cls) + '</span><h3>' + esc(f.name) + '</h3><p class="fl-tag">' + esc(f.tag) + '</p><p class="fl-d">' + esc(f.d) + '</p>' +
      '<div class="fl-use">' + f.use.map(function (u) { return '<span>' + esc(u) + '</span>'; }).join('') + '</div></div></li>';
  }).join('');
  document.getElementById('kitPics').innerHTML = B.kitPics.map(function (k) {
    return '<figure class="kp rv"><div class="dr-img">' + (k.img ? '<img src="assets/img/drones/' + k.img + '.webp" alt="' + esc(k.name) + '" loading="lazy" decoding="async">' : '<b class="kp-word">' + esc(k.word) + '</b>') + '</div>' +
      '<figcaption><span class="fl-n">' + esc(k.cls) + '</span><h3>' + esc(k.name) + '</h3><p>' + esc(k.d) + '</p></figcaption></figure>';
  }).join('');
  V.initAll(document);
})();
