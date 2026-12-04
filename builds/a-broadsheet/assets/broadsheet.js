// ASAP Personnel concept A, "The Broadsheet". Small, dependency-free.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Today's date in the dateline, Central time (the paper is printed in Addison).
  var d = document.querySelector('[data-today]');
  if (d) {
    try {
      d.textContent = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/Chicago' }).format(new Date());
    } catch (e) {}
  }

  // ---------- The edition switch ----------
  var KEY = 'asap-edition';
  var buttons = document.querySelectorAll('[data-edition-btn]');
  var front = document.querySelector('[data-front]');

  function current() {
    var q = new URLSearchParams(location.search).get('edition');
    if (q === 'employer' || q === 'seeker') return q;
    try { return localStorage.getItem(KEY) || 'seeker'; } catch (e) { return 'seeker'; }
  }

  function applyText(ed) {
    document.querySelectorAll('[data-ed]').forEach(function (el) {
      el.hidden = el.getAttribute('data-ed') !== ed;
    });
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-edition-btn') === ed)); });
    root.setAttribute('data-edition', ed);
    if (front) front.classList.toggle('is-employer', ed === 'employer');
  }

  // FLIP: record where each block sits, re-typeset, then slide each block from old spot to new.
  function setEdition(ed, animate) {
    var blocks = front ? Array.prototype.slice.call(front.querySelectorAll('[data-flip]')) : [];
    var first = new Map();
    if (animate && !reduce) blocks.forEach(function (b) { first.set(b, b.getBoundingClientRect()); });

    applyText(ed);
    try { localStorage.setItem(KEY, ed); } catch (e) {}
    var url = new URL(location.href);
    if (ed === 'employer') url.searchParams.set('edition', 'employer'); else url.searchParams.delete('edition');
    history.replaceState(null, '', url);

    var live = document.querySelector('[data-edition-live]');
    if (live) live.textContent = ed === 'employer' ? 'Now reading the Employer Edition.' : 'Now reading the Job Seeker Edition.';

    if (!animate || reduce) return;
    blocks.forEach(function (b) {
      var a = first.get(b); if (!a) return;
      var z = b.getBoundingClientRect();
      var dx = a.left - z.left, dy = a.top - z.top;
      b.animate([
        { transform: 'translate(' + dx + 'px,' + dy + 'px)' },
        { transform: 'translate(0,0)' }
      ], { duration: 620, easing: 'cubic-bezier(.2,.7,.1,1)' });
    });
    front.querySelectorAll('[data-ed]:not([hidden])').forEach(function (el) {
      el.classList.remove('ink-in'); void el.offsetWidth; el.classList.add('ink-in');
    });
  }

  if (buttons.length) {
    applyText(current());
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var ed = b.getAttribute('data-edition-btn');
        if (root.getAttribute('data-edition') !== ed) setEdition(ed, true);
      });
    });
  }

  // ---------- Concept forms: never submit anywhere ----------
  document.querySelectorAll('form[data-concept]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var s = f.querySelector('.form-status');
      if (!f.checkValidity()) { f.reportValidity(); return; }
      if (s) s.textContent = 'Design concept: this form is not connected, so nothing was sent.';
    });
  });
})();
