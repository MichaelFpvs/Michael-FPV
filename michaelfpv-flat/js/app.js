/* MichaelFPV — shared components & behaviours (no dependencies) */
(function () {
  'use strict';
  var S = window.SITE;
  var root = document.documentElement;
  root.classList.add('js');
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TOUCH = window.matchMedia('(hover: none)').matches;
  var conn = navigator.connection || {};
  var LITE = conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '');
  var page = document.body.getAttribute('data-page') || '';

  /* ---------- helpers ---------- */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var catLabel = function (k) { var c = S.categories.filter(function (x) { return x.key === k; })[0]; return c ? c.label : k; };
  var pad2 = function (n) { return (n < 10 ? '0' : '') + n; };
  var ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
    vol: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z"/></svg>',
    mute: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9zm12.6 3 2.7-2.7-1.4-1.4L14.2 10.6 11.5 7.9l-1.4 1.4 2.7 2.7-2.7 2.7 1.4 1.4 2.7-2.7 2.7 2.7 1.4-1.4z"/></svg>',
    full: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"/></svg>'
  };
  window.V = { esc: esc, catLabel: catLabel, ICON: ICON, pad2: pad2 };

  /* ---------- media (all paths come from SITE.media) ---------- */
  var M = function (k) { return S.media[k] || {}; };
  var isV = function (k) { return M(k).orient === 'v'; };
  V.poster = function (k, small) { var m = M(k); return 'assets/img/' + m.file + (small ? '-640' : '') + '.webp'; };
  V.src = function (k) { return 'assets/video/' + M(k).file + '.mp4'; };
  V.isVertical = isV; V.M = M;
  /* Desktop shows every film as 16:9: vertical clips swap to their landscape twin. Phones keep native 9:16. */
  V.desk = !!(window.matchMedia && window.matchMedia('(min-width:901px)').matches);
  V.clip = function (k) { var m = M(k); return (V.desk && m.orient === 'v' && m.twin) ? m.twin : k; };
  V.media = function (o) {
    if (V.desk && M(o.clip).orient === 'v') { o = Object.assign({}, o, { clip: V.clip(o.clip) }); if (o.ar === '9/16') delete o.ar; }
    var m = M(o.clip), vert = m.orient === 'v';
    var ar = o.ar || (vert ? '9/16' : '16/9');
    var mode = o.mode || 'hover'; // hover | auto | none
    var vid = mode === 'none' ? '' :
      '<video muted loop playsinline preload="none" tabindex="-1" aria-hidden="true" data-clip="' + o.clip + '" data-mode="' + mode + '"></video>';
    var w = vert ? 720 : 1280, h = vert ? 1280 : 720, sw = vert ? 360 : 640;
    var sizes = o.sizes || (vert ? '(max-width:700px) 60vw, 25vw' : '(max-width:800px) 100vw, 66vw');
    return '<div class="media ' + (o.cls || '') + '" style="aspect-ratio:' + ar + '"><img src="' + V.poster(o.clip) + '" srcset="' + V.poster(o.clip, true) + ' ' + sw + 'w, ' + V.poster(o.clip) + ' ' + w + 'w" sizes="' + sizes + '" alt="' + esc(o.alt != null ? o.alt : (m.alt || '')) +
      '" width="' + w + '" height="' + h + '" loading="' + (o.eager ? 'eager' : 'lazy') + '" decoding="async"' + (o.eager ? ' fetchpriority="high"' : '') + '>' + vid + (o.shade ? '<span class="shade"></span>' : '') + '</div>';
  };
  V.tile = function (p, i, extra) {
    var vert = p.format === 'vertical' && !V.desk;
    var ar = vert ? '9/16' : ({ wide: '16/9', tall: '4/5', square: '1/1' }[p.shape] || '16/9');
    var shape = vert ? 'vert' : (p.shape || '');
    var m = M(p.clip);
    var inner = '' + (vert ? '<span class="fmt glass">9:16</span>' : '');
    var mh = V.media({ clip: p.clip, ar: ar, alt: (m.alt || '') + ' — ' + p.title });
    mh = mh.slice(0, mh.lastIndexOf('</div>')) + inner + '</div>';
    return '<a class="tile ' + shape + ' ' + (extra || '') + '" href="' + V.projectUrl(p) + '" data-cat="' + p.cat + '" aria-label="' + esc(p.title) + ' — view project">' + mh +
      '<div class="meta"><div><span class="num">' + pad2(i + 1) + '</span><h3>' + esc(p.title) + '</h3></div>' +
      '<div class="cat">' + esc(catLabel(p.cat)) + '</div></div></a>';
  };
  V.projectUrl = function (p) { return (V.base || '') + 'portfolio/' + p.slug + '.html'; };
  function pickSrc(clip) {
    var m = M(clip), small = window.innerWidth <= 760 || LITE;
    return 'assets/video/' + m.file + (small && m.mobile !== false ? '-mobile' : '') + '.mp4';
  }
  /* Cloudflare Stream (HLS): native on Safari/iOS, hls.js (self-hosted, loaded on demand) elsewhere */
  function bootHls(v, auto) {
    if (v.__hls) { try { v.__hls.destroy(); } catch (e) {} v.__hls = null; }
    var h = new window.Hls({ capLevelToPlayerSize: true, startLevel: -1, startPosition: 0, startLevel: 0, startFragPrefetch: true, lowLatencyMode: false, maxBufferLength: 14, maxMaxBufferLength: 30, maxBufferSize: 40 * 1000 * 1000, backBufferLength: 15, maxBufferHole: 0.5, nudgeMaxRetry: 10, manifestLoadingMaxRetry: 8, levelLoadingMaxRetry: 8, fragLoadingMaxRetry: 8 });
    v.__hls = h;
    h.on(window.Hls.Events.ERROR, function (ev, d) {
      if (!d.fatal) { if (d.details === 'bufferFullError' || d.details === 'bufferAppendError') { try { h.recoverMediaError(); } catch (e) {} } return; }
      if (d.type === window.Hls.ErrorTypes.MEDIA_ERROR) h.recoverMediaError();
      else setTimeout(function () { if (v.__url) bootHls(v); }, 800);   /* network or other fatal: rebuild the player */
    });
    h.on(window.Hls.Events.MANIFEST_PARSED, function () { if (auto === false) return; var p = v.play(); if (p && p.then) p.then(function () { v.classList.add('is-on'); }).catch(function () {}); });
    h.loadSource(v.__url); h.attachMedia(v);
  }
  function startHls(v, auto) {
    whenHls(function () {
      if (window.Hls && window.Hls.isSupported()) { bootHls(v, auto); return; }   /* hls.js wherever the browser can do it */
      v.src = v.__url; v.__native = 1;                                           /* iPhone Safari: native HLS */
      var p0 = v.play(); if (p0 && p0.catch) p0.catch(function () {});
    });
  }
  var hlsQ = [], hlsLoading = false;
  function whenHls(cb) {   /* load the HLS player only when a video actually needs the fallback */
    if (window.Hls) { cb(); return; }
    hlsQ.push(cb);
    if (hlsLoading) return; hlsLoading = true;
    var s = document.createElement('script'); s.src = 'assets/js/hls.min.js';
    s.onload = function () { hlsQ.splice(0).forEach(function (f) { f(); }); };
    document.head.appendChild(s);
  }
  /* Fastest path first: Cloudflare's plain MP4 (starts almost instantly, loops natively).
     If "Downloads" is not enabled for a video, it falls back to HLS and remembers that. */
  var NOMP4 = {}; try { NOMP4 = JSON.parse(localStorage.getItem('mfpv-nomp4') || '{}'); } catch (e) {}
  function attachStream(v, id, auto) {
    if (v.__stream) return; v.__stream = 1;
    id = id || S.stream.id;
    var host = (S.stream && S.stream.host) || 'videodelivery.net';
    v.__url = 'https://' + host + '/' + id + '/manifest/video.m3u8';
    if (NOMP4[id] || (S.stream && S.stream.mp4 === false)) { startHls(v, auto); return; }
    v.__mp4 = 1; v.preload = 'auto';
    whenHls(function () {});   /* have the streaming fallback ready in parallel */
    v.addEventListener('error', function () {
      if (!v.__mp4) return; v.__mp4 = 0;
      NOMP4[id] = 1; try { localStorage.setItem('mfpv-nomp4', JSON.stringify(NOMP4)); } catch (e) {}
      v.removeAttribute('src'); try { v.load(); } catch (e) {}
      startHls(v, auto);
    }, { once: true });
    v.src = 'https://' + host + '/' + id + '/downloads/default.mp4';
    if (auto === false) return;
    var p = v.play(); if (p && p.then) p.then(function () { v.classList.add('is-on'); }).catch(function () {});
  }
  /* restart from 0; streams reload their segments so a finished clip really plays again */
  function restartVideo(v) {
    if (v.__rs) return; v.__rs = 1; setTimeout(function () { v.__rs = 0; }, 1500);
    if (v.__mp4) { try { v.currentTime = 0; } catch (e) {} }
    else if (v.__url && v.__native) { v.src = v.__url; }
    else if (v.__url && window.Hls) { bootHls(v); return; }          /* brand-new player: always plays again */
    else { try { v.currentTime = 0; } catch (e) {} }
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  V.restartVideo = restartVideo;
  function startVideo(v) {
    var cs = M(v.dataset.clip).stream;
    if (v.dataset.stream && S.stream) { attachStream(v, v.dataset.stream.length > 3 ? v.dataset.stream : null); }
    else if (cs) { attachStream(v, cs); }
    else if (!v.getAttribute('src')) {
      v.src = pickSrc(v.dataset.clip);
      v.addEventListener('error', function () { // fall back to full file if small variant is missing
        if (/-mobile\.mp4$/.test(v.src)) { v.src = V.src(v.dataset.clip); v.play().catch(function(){}); }
      }, { once: true });
    }
    clearTimeout(v.__t);
    var p = v.play();
    if (p && p.then) p.then(function () { v.classList.add('is-on'); }).catch(function () {});
  }
  function stopVideo(v, reset) {
    v.classList.remove('is-on');            // fade back to the poster first…
    clearTimeout(v.__t);
    v.__t = setTimeout(function () {        // …then actually pause (cheap on battery, no visible cut)
      if (!v.classList.contains('is-on')) { v.pause(); if (reset) { try { v.currentTime = 0; } catch (e) {} } }
    }, 650);
  }
  function initVideos(scope) {
    var vids = $$('video[data-clip]', scope);
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) startVideo(v); else stopVideo(v, false);
      });
    }, { rootMargin: '500px 0px', threshold: 0.01 }) : null;
    vids.forEach(function (v) {
      if (v.__init) return; v.__init = true;
      var mode = v.dataset.mode;
      if (io) io.observe(v); else startVideo(v); return;   /* every film plays on its own, always looping */
      var host = v.closest('.tile,.cl,.panel,.rs') || v.parentNode;
      host.addEventListener('pointerenter', function () { startVideo(v); });
      host.addEventListener('pointerleave', function () { stopVideo(v, true); });
      host.addEventListener('focusin', function () { startVideo(v); });
      host.addEventListener('focusout', function () { stopVideo(v, true); });
    });
  }
  V.initVideos = initVideos;


  /* ---------- reusable video player + modal ---------- */
  V.player = function (host, o) {
    o = Object.assign({}, o, { clip: V.clip(o.clip) });
    o.autoplay = o.autoplay !== false; // films start on their own (muted, looping) — no play button needed
    var vert = isV(o.clip), clip = o.clip, I = ICON, id = 'p' + Math.random().toString(36).slice(2, 7);
    host.innerHTML = '<div class="player' + (vert ? ' v' : '') + (o.autoplay ? '' : ' paused') + '"><img class="poster" src="' + V.poster(clip) + '" alt="' + esc(M(clip).alt || '') + '" width="' + (vert ? 720 : 1280) + '" height="' + (vert ? 1280 : 720) + '">' +
      '<video muted loop playsinline preload="' + (o.autoplay ? 'auto' : 'metadata') + '" poster="' + V.poster(clip) + '" aria-label="' + esc(o.title || M(clip).title || '') + '"><source src="' + V.src(clip) + '" type="video/mp4"></video>' +
      '<button class="bigplay" aria-label="Play video"><span>' + I.play + '</span></button>' +
      '<div class="ctrls"><button class="c-tp" aria-label="Play">' + I.play + '</button><div class="time">0:00 / 0:00</div>' +
      '<div class="seek" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>' +
      '<button class="c-mt" aria-label="Mute">' + I.vol + '</button><button class="c-fs" aria-label="Fullscreen">' + I.full + '</button></div></div>';
    if (M(clip).stream) { var pv = host.querySelector('video'), ps = pv.querySelector('source'); if (ps) pv.removeChild(ps); attachStream(pv, M(clip).stream, false); if (o.autoplay) pv.addEventListener('loadedmetadata', function () { pv.play().catch(function () {}); }); }
    { var mb = host.querySelector('.c-mt'); if (mb) mb.remove(); }   /* no sound control: every film is silent */
    var pl = $('.player', host), v = $('video', pl), poster = $('.poster', pl), tp = $('.c-tp', pl), tm = $('.time', pl), sk = $('.seek', pl), sf = $('i', sk), mt = $('.c-mt', pl);
    var fmt = function (t) { t = Math.max(0, t || 0); return Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0'); };
    var toggle = function () { if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); };
    v.addEventListener('play', function () { pl.classList.add('playing'); pl.classList.remove('paused'); poster.style.display = 'none'; tp.innerHTML = I.pause; tp.setAttribute('aria-label', 'Pause'); });
    v.addEventListener('pause', function () { pl.classList.add('paused'); tp.innerHTML = I.play; tp.setAttribute('aria-label', 'Play'); });
    v.addEventListener('timeupdate', function () { var r = v.duration ? v.currentTime / v.duration : 0; sf.style.width = (r * 100) + '%'; sk.setAttribute('aria-valuenow', Math.round(r * 100)); tm.textContent = fmt(v.currentTime) + ' / ' + fmt(v.duration); });
    v.addEventListener('loadedmetadata', function () { tm.textContent = '0:00 / ' + fmt(v.duration); });
    $('.bigplay', pl).addEventListener('click', toggle); tp.addEventListener('click', toggle); v.addEventListener('click', toggle);
    var drag = false;
    function seekTo(e) { var r = sk.getBoundingClientRect(); if (v.duration) v.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * v.duration; }
    sk.addEventListener('pointerdown', function (e) { drag = true; sk.setPointerCapture(e.pointerId); seekTo(e); });
    sk.addEventListener('pointermove', function (e) { if (drag) seekTo(e); });
    sk.addEventListener('pointerup', function () { drag = false; });
    sk.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') v.currentTime += 5; if (e.key === 'ArrowLeft') v.currentTime -= 5; });
    if (mt) mt.addEventListener('click', function () { v.muted = !v.muted; mt.innerHTML = v.muted ? I.mute : I.vol; mt.setAttribute('aria-label', v.muted ? 'Unmute' : 'Mute'); });
    $('.c-fs', pl).addEventListener('click', function () {
      var fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (fsEl) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
      else if (pl.requestFullscreen) pl.requestFullscreen(); else if (pl.webkitRequestFullscreen) pl.webkitRequestFullscreen(); else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
    });
    v.muted = true; v.volume = 0; if (mt) { mt.innerHTML = v.muted ? I.mute : I.vol; mt.setAttribute('aria-label', v.muted ? 'Unmute' : 'Mute'); }
    var inView = !('IntersectionObserver' in window), userPaused = false;
    var tryPlay = function () { var p = v.play(); if (p && p.catch) p.catch(function () { pl.classList.add('blocked'); }); };
    v.addEventListener('click', function () { userPaused = !v.paused; });
    if (o.autoplay && !RM) {
      if (o.modal || !('IntersectionObserver' in window)) tryPlay();
      else new IntersectionObserver(function (es) {   // play when seen, pause when not
        es[0].isIntersecting ? (!userPaused && tryPlay()) : v.pause();
      }, { threshold: 0.35 }).observe(pl);
    } else if (RM) pl.classList.add('blocked');
    return { el: pl, video: v, toggle: toggle };
  };
  V.openVideo = function (o) {
    var m = $('#vmodal');
    if (!m) {
      m = document.createElement('div'); m.id = 'vmodal'; m.className = 'modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Video player'); m.setAttribute('aria-hidden', 'true');
      m.innerHTML = '<button class="x glass" aria-label="Close video">✕</button><div class="box"></div>';
      document.body.appendChild(m);
      m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('.x')) V.closeVideo(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') V.closeVideo(); });
    }
    var box = $('.box', m); box.className = 'box' + (isV(o.clip) ? ' v' : '');
    var h = document.createElement('div'); box.innerHTML = ''; box.appendChild(h);
    V.player(h, { clip: o.clip, title: o.title, autoplay: true, sound: true, modal: true });
    if (o.title) box.insertAdjacentHTML('beforeend', '<div class="cap"><h3>' + esc(o.title) + '</h3>' + (o.caption ? '<p>' + esc(o.caption) + '</p>' : '') + '</div>');
    V._last = o.trigger || document.activeElement;
    m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
    $('.x', m).focus();
  };
  V.closeVideo = function () {
    var m = $('#vmodal'); if (!m || !m.classList.contains('open')) return;
    m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); document.body.style.overflow = '';
    var v = $('video', m); if (v) v.pause(); setTimeout(function () { $('.box', m).innerHTML = ''; }, 400);
    if (V._last && V._last.focus) V._last.focus();
  };

  /* ---------- header / footer ---------- */
  var links = [['index.html', 'Home', 'home'], ['services.html', 'Services', 'services'], ['about.html', 'About', 'about'], ['bts.html', 'BTS', 'bts'], ['corporate.html', 'Get involved', 'corporate'], ['course.html', 'Learn', 'course']];
  function buildHeader() {
    var el = $('#site-header'); if (!el) return;
    var nl = links.map(function (l) { return '<a class="nl" href="' + l[0] + '"' + (page === l[2] ? ' aria-current="page"' : '') + '>' + l[1] + '</a>'; }).join('');
    var svc = [['commercial', 'Commercial and Broadcast'], ['real-estate', 'Real Estate Fly-Through'], ['weddings', 'Weddings'], ['fpv', 'Ground Video and Photos']];
    var cur = function (k) { return page === k ? ' aria-current="page"' : ''; };
    var bg = function (l) { return '<a class="big" href="' + l[0] + '"' + cur(l[2]) + '>' + l[1] + '</a>'; };
    var mm = bg(['index.html', 'Home', 'home']) + bg(['services.html', 'Services', 'services']) +
      svc.map(function (s) { return '<a class="sub" href="services.html#' + s[0] + '">' + s[1] + '</a>'; }).join('') +
      bg(['bts.html', 'BTS', 'bts']) + bg(['about.html', 'About', 'about']) + '<hr class="mm-sep">' +
      bg(['corporate.html', 'Get involved', 'corporate']) + bg(['course.html', 'Learn', 'course']) +
      '<a class="mm-cta" href="contact.html">Get a quote</a>';
    el.outerHTML = '<header class="header" id="hdr"><div class="wrap"><a class="logo" href="index.html" aria-label="' + S.brand + ' — home"><span class="wm">Michael<b>FPV</b></span></a><nav class="nav glass" aria-label="Primary">' + nl +
      '<a class="btn btn--sm btn--glass" href="contact.html">Contact <span class="arr">→</span></a></nav>' +
      '<a class="hdr-cta" href="contact.html">Contact</a><button class="menu-btn glass" aria-label="Open menu" aria-expanded="false" aria-controls="mm"><span></span><span></span><span></span></button></div></header>' +
      '<div class="mobile-menu" id="mm" aria-hidden="true">' + mm + '<div class="mm-foot"><a href="mailto:' + S.email + '">' + S.email + '</a><a href="tel:' + S.phone.replace(/[^+\d]/g, '') + '">' + S.phone + '</a></div></div>';
  }
  function buildFooter() {
    var el = $('#site-footer'); if (!el) return;
    var soc = S.socials.map(function (s) { return '<li><a href="' + s.url + '" target="_blank" rel="noopener noreferrer">' + s.name + ' ↗</a></li>'; }).join('');
    el.outerHTML = '<footer class="footer"><div class="wrap"><div class="foot-top"><div class="foot-brand"><a class="logo" href="index.html"><span class="wm">Michael<b>FPV</b></span></a><p>' +
      'FPV and cinematic aerial production for brands, builders and creators. ' + S.location + '.</p><a class="ig-follow" href="' + S.socials[0].url + '" target="_blank" rel="noopener noreferrer" aria-label="MichaelFPV on Instagram"><span class="ig-ico"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg></span><span>Follow us on Instagram</span></a></div>' +
      '<div><p class="fh">Navigate</p><ul><li><a href="index.html">Home</a></li><li><a href="services.html">Services</a></li><li><a href="about.html">About</a></li><li><a href="bts.html">Behind the scenes</a></li><li><a href="corporate.html">Get involved</a></li><li><a href="course.html">Learn</a></li><li><a href="contact.html">Contact</a></li></ul></div>' +
      '<div><p class="fh">Services</p><ul>' + S.services.map(function (s) { return '<li><a href="services.html#' + s.slug + '">' + s.title + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><p class="fh">Charlotte, NC</p><ul><li><a href="charlotte-fpv-drone-videography.html">FPV drone videography</a></li><li><a href="charlotte-real-estate-drone-video.html">Real estate drone video</a></li><li><a href="charlotte-wedding-videographer.html">Wedding videographer</a></li><li><a href="charlotte-commercial-video-production.html">Commercial video</a></li><li><a href="charlotte-drone-services.html">Drone services</a></li><li><a href="north-carolina-drone-services.html">NC drone services</a></li><li><a href="professional-fpv-pilots-charlotte.html">FPV pilots</a></li><li><a href="charlotte-drone-company.html">Drone company</a></li></ul></div>' +
      '<div><p class="fh">Follow</p><ul>' + soc + '</ul></div>' +
      '<div><p class="fh">Contact</p><ul><li><a href="mailto:' + S.email + '">' + S.email + '</a></li><li><a href="tel:' + S.phone.replace(/[^+\d]/g, '') + '">' + S.phone + '</a></li><li style="color:var(--mut)">' + S.hours + '</li></ul></div></div></div>' +
      '<div class="foot-big" aria-hidden="true">' + S.brand + '</div><div class="wrap"><div class="foot-bot"><span>© ' + new Date().getFullYear() + ' ' + S.brand + ' · All rights reserved</span><span>Licensed & insured · FAA Part 107 · <a href="terms.html">Terms of Service</a></span><a class="ig-ico" href="' + S.socials[0].url + '" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg></a><a href="#top">Back to top ↑</a></div></div></footer>' +
      '';
  }
  buildHeader(); buildFooter();
  /* floating Telegram chat button: shows only when SITE.telegram is set */
  if (S.telegram && page !== 'terms') {
    var tg = document.createElement('a'); tg.className = 'tg-btn'; tg.href = 'https://t.me/' + S.telegram.replace(/^@/, ''); tg.target = '_blank'; tg.rel = 'noopener noreferrer'; tg.setAttribute('aria-label', 'Chat with us on Telegram');
    tg.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.5 3.2 2.7 10.4c-.9.4-.9 1.1-.2 1.3l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3-14.3c.3-1.2-.4-1.7-1.1-1.5zM8.4 13.1l9.9-6.2c.5-.3.9-.1.5.2l-8.1 7.3-.3 3.4z"/></svg><span>Chat on Telegram</span>';
    document.body.appendChild(tg);
  }
  var cu = document.createElement('div'); cu.className = 'curtain'; cu.id = 'curtain'; cu.setAttribute('aria-hidden', 'true');
  cu.innerHTML = '<div class="cu-in"><span class="cu-logo"><b class="wm">Michael<b style="color:var(--accent)">FPV</b></b></span><span class="cu-n"><span id="cuN">0</span>%</span></div>';
  document.body.appendChild(cu);

  /* header behaviour */
  var hdr = $('#hdr'), lastY = 0, mm = $('#mm'), mb = $('.menu-btn');
  var prog = document.createElement('div'); prog.className = 'progress'; prog.setAttribute('aria-hidden', 'true'); hdr.appendChild(prog);
  function onScroll() {
    var y = window.scrollY;
    hdr.classList.toggle('is-solid', y > 40);
    hdr.classList.remove('is-hidden');
    var under = document.elementsFromPoint(window.innerWidth > 900 ? window.innerWidth / 2 : 40, 30), lt = false;
    for (var i = 0; i < under.length; i++) { var s = under[i].closest && under[i].closest('section'); if (s) { lt = s.classList.contains('th-light') || s.classList.contains('th-skin'); break; } }
    hdr.classList.toggle('on-light', lt);
    lastY = y;
    var dh = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.transform = 'scaleX(' + (dh > 0 ? Math.min(1, y / dh) : 0).toFixed(4) + ')';
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    mb.setAttribute('aria-expanded', open); mb.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mm.setAttribute('aria-hidden', !open);
    hdr.classList.remove('is-hidden');
  }
  mb.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false); });

  /* page transitions: curtain wipe + one-time preloader */
  var curtain = $('#curtain');
  var ss = (function () { try { return window.sessionStorage; } catch (e) { return { getItem: function () { return 1; }, setItem: function () {} }; } })();
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a) return;
    var href = a.getAttribute('href');
    if (!href || a.target || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || /^(mailto:|tel:|#|http)/.test(href) || a.hasAttribute('download')) return;
    e.preventDefault();
    setMenu(false);
    var dest = a.href;
    if (RM) { location.href = dest; return; }
    ss.setItem('volta-vt', '1');
    curtain.classList.remove('leave', 'instant'); curtain.classList.add('cover');
    setTimeout(function () { location.href = dest; }, 430);
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) { curtain.className = 'curtain'; ss.removeItem('volta-vt'); } });
  function ready(d) { setTimeout(function () { document.body.classList.add('is-ready'); }, d); }
  setTimeout(function () { document.body.classList.add('is-ready'); }, 5000);
  (function intro() {
    var first = !ss.getItem('volta-seen'), vt = ss.getItem('volta-vt');
    ss.removeItem('volta-vt'); ss.setItem('volta-seen', '1');
    if (RM || (!first && !vt)) { root.classList.remove('cover-now'); ready(60); return; }
    curtain.className = 'curtain cover instant' + (first ? ' pre' : '');
    root.classList.remove('cover-now');
    var done = function () {
      curtain.classList.remove('instant'); void curtain.offsetWidth; curtain.classList.add('leave');
      ready(first ? 380 : 260);
      setTimeout(function () { curtain.className = 'curtain'; }, 800);
    };
    if (!first) { requestAnimationFrame(function () { requestAnimationFrame(done); }); return; }
    var n = $('#cuN'), t0 = performance.now(), shown = 0, target = 8, fin = false, MIN = 650, MAX = 2600;
    var hp = $('.hero .media img, .phero .media img');
    var gate = [
      (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { target = Math.max(target, 55); }),
      new Promise(function (res) { if (!hp || hp.complete) return res(); hp.addEventListener('load', res); hp.addEventListener('error', res); }).then(function () { target = Math.max(target, 92); })
    ];
    Promise.all(gate).then(function () { fin = true; });
    (function step(t) {
      var el = t - t0;
      shown += (Math.min(target, 100) - shown) * 0.14;
      if (fin && el > MIN) shown = 100; else shown = Math.min(shown, 96);
      if (n) n.textContent = Math.round(shown);
      if (shown >= 99.5 || el > MAX) { if (n) n.textContent = 100; setTimeout(done, 90); } else requestAnimationFrame(step);
    })(t0);
  })();
  $$('a[href="#top"]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); }); });

  /* ---------- reveal ---------- */
  V.initReveal = function (scope) {
    $$('[data-split]', scope).forEach(function (el) {
      if (el.__sp) return; el.__sp = true;
      var i = 0;
      (function walk(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (n) {
          if (n.nodeType === 3) {
            var frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function (t) {
              if (!t) return;
              if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(' ')); return; }
              var w = document.createElement('span'); w.className = 'w';
              var s = document.createElement('span'); s.textContent = t; s.style.setProperty('--i', i++); w.appendChild(s); frag.appendChild(w);
            });
            node.replaceChild(frag, n);
          } else if (n.nodeType === 1) walk(n);
        });
      })(el);
      el.classList.add('split');
    });
    var els = $$('.rv,.rv-img,.split', scope);
    if (!('IntersectionObserver' in window) || RM) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (e) { if (!e.classList.contains('in')) io.observe(e); });
  };

  /* scroll-linked words */
  function initWords() {
    $$('.words').forEach(function (el) {
      var out = [];
      (function walk(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (n) {
          if (n.nodeType === 3) {
            var f = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function (t) {
              if (!t) return;
              if (/^\s+$/.test(t)) { f.appendChild(document.createTextNode(' ')); return; }
              var s = document.createElement('span'); s.className = 'wd'; s.textContent = t; f.appendChild(s); out.push(s);
            });
            node.replaceChild(f, n);
          } else if (n.nodeType === 1) walk(n);
        });
      })(el);
      if (RM) { out.forEach(function (s) { s.classList.add('on'); }); return; }
      var tick = function () {
        var r = el.getBoundingClientRect(), vh = window.innerHeight;
        var p = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
        var n = Math.round(Math.max(0, Math.min(1, p)) * out.length);
        out.forEach(function (s, i) { s.classList.toggle('on', i < n); });
      };
      window.addEventListener('scroll', tick, { passive: true }); window.addEventListener('resize', tick); tick();
    });
  }

  /* parallax */
  function initParallax() {
    var items = $$('[data-parallax]'); if (!items.length || RM) return;
    var ticking = false;
    function upd() {
      var vh = window.innerHeight;
      items.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var k = parseFloat(el.dataset.parallax) || 0.1;
        var mid = r.top + r.height / 2 - vh / 2;
        el.style.transform = 'translate3d(0,' + (-mid * k).toFixed(1) + 'px,0)';
      });
      ticking = false;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }

  /* counters */
  function initCounters() {
    var els = $$('[data-count]').filter(function (e) { return !e.__c; }); if (!els.length) return;
    els.forEach(function (e) { e.__c = 1; });
    function run(el) {
      var end = parseFloat(el.dataset.count), suf = el.dataset.suffix || '', dec = (el.dataset.count.split('.')[1] || '').length;
      if (RM) { el.textContent = end.toFixed(dec) + suf; return; }
      var t0 = performance.now(), d = 1600;
      (function step(t) {
        var p = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - p, 4);
        el.textContent = (end * e).toFixed(dec) + suf;
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }); }, { threshold: 0.6 });
    els.forEach(function (e) { io.observe(e); });
  }

  V.initCounters = initCounters;


  /* ---- home: one continuous ambient backdrop. Colour and glow glide from section to section as you scroll,
         so there are no hard edges, just a slow change of mood. ---- */
  function initAmbient() {
    if (['home', 'services', 'about', 'bts'].indexOf(page) < 0) return;
    var secs = $$('main > section, #main > section, section').filter(function (s) { return s.parentNode && s.closest('main, #main'); });
    if (!secs.length) secs = $$('section');
    var TONES = [ // base rgb, glow rgb, second glow rgb, glow x%: dark, rich colours that drift as you scroll
      ['10,10,10', '40,34,30', '18,18,18', 78],
      ['8,13,24', '24,50,96', '14,22,44', 20],
      ['22,10,8', '110,42,20', '40,16,10', 82],
      ['8,18,14', '20,78,58', '12,34,28', 25],
      ['18,9,22', '84,36,104', '30,14,40', 75],
      ['10,10,10', '52,52,52', '24,24,24', 40],
      ['24,14,6', '120,70,18', '44,26,8', 70],
      ['6,14,22', '16,70,110', '10,28,46', 30]
    ];




    var el = document.createElement('div'); el.id = 'ambient'; el.setAttribute('aria-hidden', 'true'); document.body.insertBefore(el, document.body.firstChild);
    var P = function (s) { return s.split(',').map(Number); };
    var mix = function (a, b, t) { return a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }).join(','); };
    var tick = false, tops = [];
    var measure = function () { tops = secs.map(function (s) { var r = s.getBoundingClientRect(); return r.top + window.scrollY + r.height / 2; }); };
    var run = function () {
      tick = false;
      var pos = window.scrollY + window.innerHeight * 0.5, i = 0;
      while (i < tops.length - 1 && pos > tops[i + 1]) i++;
      var j = Math.min(i + 1, tops.length - 1), span = (tops[j] - tops[i]) || 1;
      var t = Math.max(0, Math.min(1, (pos - tops[i]) / span)); t = t * t * (3 - 2 * t);
      var tn = function (k) { return TONES[k % TONES.length]; };
      var A = tn(i), Bt = tn(j);
      el.style.setProperty('--b', mix(P(A[0]), P(Bt[0]), t));
      el.style.setProperty('--g', mix(P(A[1]), P(Bt[1]), t));
      el.style.setProperty('--g2', mix(P(A[2]), P(Bt[2]), t));
      var mx = document.documentElement.scrollHeight - window.innerHeight; el.style.setProperty('--gy', (8 + 84 * Math.max(0, Math.min(1, mx > 0 ? window.scrollY / mx : 0))).toFixed(1) + '%');
      el.style.setProperty('--gx', (A[3] + (Bt[3] - A[3]) * t).toFixed(1) + '%');
    };
    var onS = function () { if (!tick) { tick = true; requestAnimationFrame(run); } };
    measure(); run();
    window.addEventListener('scroll', onS, { passive: true });
    window.addEventListener('resize', function () { measure(); onS(); });
    window.addEventListener('load', function () { measure(); run(); });
    setTimeout(function () { measure(); run(); }, 1500);
  }
  /* safety net: if any browser ever ignores the loop attribute, restart the clip so films never stop */
  /* every video is silent: re-mute if anything ever unmutes one */
  document.addEventListener('volumechange', function (e) { var v = e.target; if (v && v.tagName === 'VIDEO' && (!v.muted || v.volume > 0)) { v.muted = true; v.volume = 0; } }, true);
  document.addEventListener('ended', function (e) { var v = e.target; if (v && v.tagName === 'VIDEO') restartVideo(v); }, true);

  /* warm up: shortly after load, start buffering every streamed film (paused), so it plays at once when scrolled to */
  window.addEventListener('load', function () {
    setTimeout(function () {
      var n = 0;
      [].slice.call(document.querySelectorAll('video[data-clip]')).forEach(function (v) {
        if (n >= 8 || v.__stream) return;
        var id = (v.dataset.stream && v.dataset.stream.length > 3) ? v.dataset.stream : M(v.dataset.clip).stream;
        if (!id) return; n++; attachStream(v, id, false);
      });
    }, 900);
  });
  /* show a film the instant its first frame is ready */
  ['loadeddata', 'playing'].forEach(function (t) { document.addEventListener(t, function (e) { var v = e.target; if (v && v.tagName === 'VIDEO') v.classList.add('is-on'); }, true); });
  /* films never stop: restart on end, near-end wrap, stalls, tab return, blocked autoplay */
  (function () {
    var inV = function (v) { var r = v.getBoundingClientRect(); return r.bottom > -80 && r.top < window.innerHeight + 80 && r.width > 0; };
    var kick = function (v) { if (!v.paused && !v.ended) return; if (v.__user) return; v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function () {}); };
    var all = function () { return [].slice.call(document.querySelectorAll('video')); };
    setInterval(function () { if (document.hidden) return; all().forEach(function (v) {
      if (!v.src && !v.currentSrc && !v.__hls && !v.__url) return;
      if (!inV(v)) return;
      if (v.ended) { restartVideo(v); return; }
      if (v.paused) { v.__kt = (v.__kt || 0) + 1; if (v.__kt >= 3) { v.__kt = 0; restartVideo(v); } else kick(v); return; }
      v.__kt = 0;
      var t = v.currentTime; v.__fz = (v.__lt === t) ? (v.__fz || 0) + 1 : 0; v.__lt = t;   /* frozen 4s while "playing" */
      if (v.__fz >= 3) { v.__fz = 0; restartVideo(v); }
    }); }, 1200);
    document.addEventListener('timeupdate', function (e) { var v = e.target; if (v && v.tagName === 'VIDEO' && v.loop && v.duration > 1 && v.duration - v.currentTime < 0.25) { try { v.currentTime = 0; } catch (x) {} } }, true);
    document.addEventListener('error', function (e) { var v = e.target; if (v && v.tagName === 'VIDEO' && v.__url && !v.__mp4) setTimeout(function () { restartVideo(v); }, 500); }, true);
    document.addEventListener('pause', function (e) { var v = e.target; if (v && v.tagName === 'VIDEO' && !v.ended && !document.hidden && inV(v) && !v.__user) setTimeout(function () { kick(v); }, 250); }, true);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) all().forEach(function (v) { if (inV(v)) kick(v); }); });
    ['pointerdown', 'touchstart', 'scroll', 'keydown'].forEach(function (t) { window.addEventListener(t, function () { all().forEach(function (v) { if (inV(v)) kick(v); }); }, { passive: true, once: t !== 'scroll' }); });
  })();
  initAmbient();
  /* home: each section fades in as it arrives and dissolves as it leaves, tied to scroll */
  function initSectionFade() {
    return; /* scroll-linked fades and parallax removed: they left empty gaps while scrolling */
    
    var secs = [].slice.call(document.querySelectorAll('main > section:not(.hero)'));
    var items = secs.map(function (s) { return { s: s, w: s.querySelector('.wrap') }; }).filter(function (x) { return x.w; });
    var pars = [].slice.call(document.querySelectorAll('.dr-img img, .sc-pic img, .tm-img img')); if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) pars = [];
    var tick = false, clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
    function run() {
      tick = false;
      var vh = window.innerHeight;
      items.forEach(function (x) {
        var r = x.s.getBoundingClientRect();
        var inn = clamp((vh * 0.98 - r.top) / (vh * 0.46));           /* arriving: top edge rises from 96% to 62% */
        var out = clamp((r.bottom - vh * 0.02) / (vh * 0.46));        /* leaving: bottom edge falls from 38% to 4% */
        var o = Math.min(inn, out);
        x.w.style.opacity = o.toFixed(3);
        x.w.style.transform = 'translate3d(0,' + ((1 - inn) * 56 - (1 - out) * 56).toFixed(1) + 'px,0)';
        x.w.style.willChange = 'opacity, transform';
      });
      pars.forEach(function (e) { var r = e.getBoundingClientRect(), c = (r.top + r.height / 2 - vh / 2) / vh; e.style.transform = 'translate3d(0,' + (c * -26).toFixed(1) + 'px,0)'; });
    }
    function req() { if (!tick) { tick = true; requestAnimationFrame(run); } }
    window.addEventListener('scroll', req, { passive: true }); window.addEventListener('resize', req); run();
  }
  initSectionFade();
  document.addEventListener('click', function (e) {
    var l = e.target.closest && e.target.closest('a[href]'); if (!l || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || l.target) return;
    var h = l.getAttribute('href'); if (!h || h.charAt(0) === '#' || /^(https?:|mailto:|tel:)/.test(h) || h.indexOf('#') > -1) return;
    e.preventDefault(); document.body.classList.add('page-out'); setTimeout(function () { location.href = h; }, 320);
  });
  window.addEventListener('pageshow', function () { document.body.classList.remove('page-out'); });

  /* hero extras */
  function initHero() {
    var hero = $('.hero'); if (!hero) return;
    var rb = $('#reelBtn'); if (rb) rb.addEventListener('click', function () { V.openVideo({ clip: 'hero', title: 'Showreel', caption: 'Placeholder reel — replace with your own in assets/video.', trigger: rb }); });
    /* hero dissolves as you scroll: video + copy fade and drift, then the next section arrives on clean black */
    if (true) {
      var hm = $('.media', hero), hi = $('.hero-inner', hero), hfoot = $('.hero-foot', hero), tick = false;
      var upd = function () {
        tick = false;
        var y = Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight * 0.85)));
        hm.style.opacity = (1 - y * y).toFixed(3);
        hi.style.opacity = Math.max(0, 1 - y * 1.7).toFixed(3); hi.style.transform = 'translate3d(0,' + (y * -40).toFixed(1) + 'px,0)';
        if (hfoot) hfoot.style.opacity = Math.max(0, 1 - y * 3).toFixed(3);
      };
      window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
      upd();
    }
    var v = $('video', hero), btn = $('#heroPP');
    if (btn && v) {
      var paused = RM;
      var sync = function () { btn.innerHTML = paused ? ICON.play : ICON.pause; btn.setAttribute('aria-label', paused ? 'Play background video' : 'Pause background video'); };
      sync();
      btn.addEventListener('click', function () {
        paused = !paused;
        if (paused) v.pause(); else startVideo(v);
        sync();
      });
    }
    var tc = $('#osdTc'), alt = $('#osdAlt'), spd = $('#osdSpd'); if (!tc) return;
    var t0 = performance.now();
    setInterval(function () {
      var t = (performance.now() - t0) / 1000;
      var f = Math.floor((t % 1) * 24), s = Math.floor(t) % 60, m = Math.floor(t / 60) % 60;
      tc.textContent = '00:' + pad2(m) + ':' + pad2(s) + ':' + pad2(f);
      alt.textContent = (118 + Math.sin(t / 2.2) * 34 + Math.sin(t * 1.3) * 3).toFixed(0) + ' FT';
      spd.textContent = (62 + Math.sin(t / 1.7) * 24).toFixed(0) + ' MPH';
    }, 120);
  }

  /* skip link (works with <base href>) */
  var sk = $('.skip'); if (sk) sk.addEventListener('click', function (e) { e.preventDefault(); var m = $('#main'); if (m) { m.setAttribute('tabindex', '-1'); m.focus(); m.scrollIntoView(); } });
  /* liquid-glass specular follows the pointer */
  if (!TOUCH) document.addEventListener('pointermove', function (e) {
    var g = e.target.closest && e.target.closest('.glass,.btn--glass'); if (!g) return;
    var r = g.getBoundingClientRect();
    g.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(0) + '%');
    g.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(0) + '%');
  }, { passive: true });

  /* magnetic hover for primary buttons (pointer devices only) */
  if (!TOUCH && !RM) $$('.btn--accent,.btn--glass,.cta .btn,.hero .btn').forEach(function (b) {
    b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.setProperty('--tx', ((e.clientX - r.left - r.width / 2) * 0.12).toFixed(1) + 'px'); b.style.setProperty('--ty', ((e.clientY - r.top - r.height / 2) * 0.22).toFixed(1) + 'px'); });
    b.addEventListener('pointerleave', function () { b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px'); });
  });
  /* cinematic expanding frame */
  function initExpand() {
    var els = $$('[data-expand]'); if (!els.length) return;
    var tick = function () {
      var vh = window.innerHeight;
      els.forEach(function (el) {
        var r = el.parentNode.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
        var p = RM ? 1 : Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.85)));
        el.style.setProperty('--s', (0.82 + 0.18 * p).toFixed(3)); el.style.setProperty('--rad', ((1 - p) * 40).toFixed(1) + 'px');
      });
    };
    window.addEventListener('scroll', tick, { passive: true }); window.addEventListener('resize', tick); tick();
  }
  /* analytics (only if SITE.gaId is set) */
  if (S.gaId) window.addEventListener('load', function () {
    var g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + S.gaId; document.head.appendChild(g);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', S.gaId);
  });

  /* ---------- init ---------- */
  V.initAll = function (scope) { initVideos(scope); V.initReveal(scope); };
  document.addEventListener('DOMContentLoaded', function () {});
  /* colour bands: white / black / skin, closing call-to-action in orange */
  (function () {
    var pg = document.body.getAttribute('data-page'); if (/^(contact|terms|404)$/.test(pg || '')) return;
    var cyc = ['light', 'dark', 'skin'], i = 0;
    [].slice.call(document.querySelectorAll('main > section')).forEach(function (s) {
      if (s.classList.contains('hero') || s.classList.contains('phero2') || s.classList.contains('phero')) { s.classList.add('th-dark'); return; }
      if (s.id === 'quote') { s.classList.add('th-dark'); return; }
      if (s.classList.contains('cta-band')) { s.classList.add('th-orange'); return; }
      s.classList.add('th-' + cyc[i++ % 3]);
    });
    [].slice.call(document.querySelectorAll('.display.h-lg:not([data-split])')).forEach(function (h) { h.setAttribute('data-split', ''); });
  })();
  [].forEach.call(document.querySelectorAll('[data-media]'), function (el) { el.innerHTML = V.media({ clip: el.getAttribute('data-media'), mode: 'auto', alt: el.getAttribute('data-alt') || '' }); });
  document.addEventListener('playing', function (e) { var m = e.target && e.target.closest && e.target.closest('.media'); if (m) m.classList.add('ok'); }, true);
  V.initAll(document); initWords(); initParallax(); initCounters(); initHero(); initExpand();
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) $$('video').forEach(function (v) { v.pause(); });
    else $$('video.is-on').forEach(function (v) { if (v.dataset.mode === 'auto') v.play().catch(function () {}); });
  });
})();
