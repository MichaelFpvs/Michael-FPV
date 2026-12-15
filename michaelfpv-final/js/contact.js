(function () {
  var S = SITE, f = document.getElementById('cf');
  var sel = document.getElementById('f-service');
  var opts = S.services.map(function (s) { return '<option value="' + s.slug + '">' + V.esc(s.title) + '</option>'; });
  sel.innerHTML = '<option value="">Select a service…</option>' + opts.join('') + '<option value="corporate">Get involved / partnership</option><option value="course">Learn: free 15-minute call</option><option value="other">Something else</option>';
  var q = new URLSearchParams(location.search).get('service');
  if (q) {
    var map = { fpv: 'fpv', aerial: 'aerial', 'real-estate': 'real-estate', commercial: 'commercial', events: 'events', cinematic: 'aerial', corporate: 'corporate', course: 'course' };
    sel.value = map[q] || q; if (sel.value !== (map[q] || q)) sel.value = '';
  }
  document.getElementById('cinfo').innerHTML =
    '<li><small>Email</small><a href="mailto:' + S.email + '">' + S.email + '</a></li>' +
    '<li><small>Phone</small><a href="tel:' + S.phone.replace(/[^+\d]/g, '') + '">' + S.phone + '</a></li>' +
    (S.telegram ? '<li><small>Telegram</small><a href="https://t.me/' + S.telegram.replace(/^@/, '') + '" target="_blank" rel="noopener noreferrer">@' + S.telegram.replace(/^@/, '') + '</a></li>' : '') +
    '<li><small>Studio</small><span>' + V.esc(S.location) + '</span></li>' +
    '<li><small>Hours</small><span>' + V.esc(S.hours) + '</span></li>' +
    '<li><small>Follow</small><span>' + S.socials.map(function (s) { return '<a href="' + s.url + '" target="_blank" rel="noopener noreferrer">' + s.name + '</a>'; }).join(' · ') + '</span></li>';

  function valid() {
    var ok = true;
    [].forEach.call(f.querySelectorAll('[required]'), function (el) {
      var good = el.value.trim() && (el.type !== 'email' || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value));
      el.closest('.fld').classList.toggle('err', !good); if (!good) ok = false;
    });
    return ok;
  }
  f.addEventListener('input', function (e) { var fl = e.target.closest('.fld'); if (fl) fl.classList.remove('err'); });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!valid()) { var bad = f.querySelector('.err input,.err select,.err textarea'); if (bad) bad.focus(); return; }
    var d = {}; new FormData(f).forEach(function (v, k) { d[k] = v; });
    d.service = sel.options[sel.selectedIndex].text;
    d._subject = 'Quote request: ' + d.service + ' from ' + d.name;
    var done = function (msg) { f.style.display = 'none'; var ok = document.getElementById('cfOk'); document.getElementById('cfOkMsg').innerHTML = msg; ok.classList.add('show'); ok.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    if (S.formEndpoint) { // optional: set SITE.formEndpoint (e.g. a Formspree URL) in js/data.js
      fetch(S.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) })
        .then(function (r) { if (!r.ok) throw 0; done('We’ve received your inquiry and will reply within one business day.'); })
        .catch(function () { done('We could not send that automatically. Please email <a href="mailto:' + S.email + '" style="color:var(--accent)">' + S.email + '</a> or call <a href="tel:' + S.phone.replace(/[^+\d]/g, '') + '" style="color:var(--accent)">' + S.phone + '</a>.'); });
      return;
    }
    var body = 'Name: ' + d.name + '\nEmail: ' + d.email + '\nPhone: ' + (d.phone || '-') + '\nService: ' + d.service + '\nTarget date: ' + (d.date || '-')  + '\n\n' + d.message;
    var href = 'mailto:' + S.email + '?subject=' + encodeURIComponent('Project inquiry — ' + d.service) + '&body=' + encodeURIComponent(body);
    done('Your email app should open with the details filled in. If it didn’t, <a href="' + href + '" style="color:var(--accent)">click here</a> or write to <a href="mailto:' + S.email + '" style="color:var(--accent)">' + S.email + '</a>.');
    window.location.href = href;
  });
  V.initAll(document);
})();
