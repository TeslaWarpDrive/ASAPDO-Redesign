/* Every Seat Filled: the signature team chart.
   Pinned section; each scroll step fills one seat with a role card that slides in from the
   nearest ASAP branch marker, then reveals its skill chips. Reversible. Tapping a seat selects
   it at any time; selected seats pre-fill the request form, which opens on "Fully staffed".
   No JS or reduced motion: the HTML already shows the finished, fully staffed chart. */
(function () {
  'use strict';
  var sec = document.querySelector('[data-chart]');
  if (!sec) return;
  var ESF = window.ESF || {};
  var seats = Array.prototype.slice.call(sec.querySelectorAll('.seat'));
  var marks = Array.prototype.slice.call(sec.querySelectorAll('.bmark'));
  var countEl = sec.querySelector('[data-count]');
  var meter = Array.prototype.slice.call(sec.querySelectorAll('.meter i'));
  var live = sec.querySelector('[data-live]');
  var reqSec = document.getElementById('request');

  /* ----- selection: tap any seat at any time ----- */
  function selectedRoles() {
    return seats.filter(function (s) { return s.getAttribute('aria-pressed') === 'true'; })
      .map(function (s) { return s.getAttribute('data-role'); });
  }
  seats.forEach(function (s) {
    s.addEventListener('click', function () {
      var on = s.getAttribute('aria-pressed') !== 'true';
      s.setAttribute('aria-pressed', String(on));
      if (ESF.syncRoles) ESF.syncRoles(selectedRoles(), true);
    });
  });
  document.addEventListener('esf:roles', function (e) {
    var r = e.detail || [];
    seats.forEach(function (s) { s.setAttribute('aria-pressed', String(r.indexOf(s.getAttribute('data-role')) > -1)); });
  });
  if (ESF.selected && ESF.selected.length) {
    seats.forEach(function (s) { if (ESF.selected.indexOf(s.getAttribute('data-role')) > -1) s.setAttribute('aria-pressed', 'true'); });
  }

  var reduce = ESF.reduce || !window.gsap || !window.ScrollTrigger;
  function setCount(n) {
    if (countEl) countEl.textContent = n;
    meter.forEach(function (m, i) { m.classList.toggle('on', i < n); });
    sec.classList.toggle('is-full', n === seats.length);
  }
  if (reduce) { setCount(seats.length); if (reqSec) reqSec.classList.add('is-open'); return; } // finished state stays as authored

  gsap.registerPlugin(ScrollTrigger);
  sec.classList.add('is-live');
  var filled = 0;
  seats.forEach(function (s) { s.classList.remove('is-filled'); });
  setCount(0);

  function nearestMark(seat) {
    var r = seat.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, best = null, bd = 1e12;
    marks.forEach(function (m) {
      var mr = m.querySelector('i').getBoundingClientRect();
      var d = Math.pow(mr.left + 7 - cx, 2) + Math.pow(mr.top + 7 - cy, 2);
      if (d < bd) { bd = d; best = m; }
    });
    return best;
  }
  function fill(seat) {
    var card = seat.querySelector('.seat__card'), chips = seat.querySelectorAll('.seat__chips .chip');
    var m = nearestMark(seat);
    var sr = seat.getBoundingClientRect();
    var dx = 0, dy = 0;
    if (m) {
      var mr = m.querySelector('i').getBoundingClientRect();
      dx = mr.left + 7 - (sr.left + sr.width / 2); dy = mr.top + 7 - (sr.top + sr.height / 2);
      m.classList.add('is-sending'); setTimeout(function () { m.classList.remove('is-sending'); }, 650);
    }
    gsap.killTweensOf([card, chips]);
    seat.classList.add('is-filled');
    gsap.fromTo(card, { x: dx, y: dy, scale: 0.18, opacity: 0, autoAlpha: 0 },
      { x: 0, y: 0, scale: 1, opacity: 1, autoAlpha: 1, duration: 0.62, ease: 'power3.out', clearProps: 'transform' });
    gsap.fromTo(chips, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.07, delay: 0.42, ease: 'power2.out' });
    gsap.fromTo(seat.querySelector('.seat__filled'), { opacity: 0 }, { opacity: 1, duration: 0.25, delay: 0.38 });
  }
  function unfill(seat) {
    var card = seat.querySelector('.seat__card'), chips = seat.querySelectorAll('.seat__chips .chip');
    var m = nearestMark(seat), sr = seat.getBoundingClientRect(), dx = 0, dy = 0;
    if (m) { var mr = m.querySelector('i').getBoundingClientRect(); dx = mr.left + 7 - (sr.left + sr.width / 2); dy = mr.top + 7 - (sr.top + sr.height / 2); }
    gsap.killTweensOf([card, chips]);
    gsap.to(chips, { opacity: 0, y: 4, duration: 0.15 });
    gsap.to(card, { x: dx, y: dy, scale: 0.18, autoAlpha: 0, duration: 0.45, ease: 'power2.in',
      onComplete: function () { seat.classList.remove('is-filled'); gsap.set(card, { clearProps: 'all' }); gsap.set(chips, { clearProps: 'all' }); } });
  }
  var opened = false;
  function setStep(n) {
    if (n === filled) return;
    if (n > filled) { for (var i = filled; i < n; i++) fill(seats[i]); }
    else { for (var j = filled - 1; j >= n; j--) unfill(seats[j]); }
    filled = n;
    setCount(n);
    if (live) live.textContent = n + ' ' + (ESF.t ? ESF.t('filled') : 'of 8 seats filled');
    if (n === seats.length && !opened && reqSec) {
      opened = true;
      if (ESF.openRequest) ESF.openRequest(); else reqSec.classList.add('is-open');
      if (ESF.syncRoles) ESF.syncRoles(selectedRoles(), true);
    }
  }

  var hdrH = function () { var h = document.querySelector('.hdr'); return h ? h.offsetHeight : 0; };
  var pin = sec.querySelector('.chart-pin');
  var st = ScrollTrigger.create({
    trigger: pin,
    start: function () { return 'top top+=' + Math.min(hdrH(), 84); },
    end: function () { return '+=' + Math.round(window.innerHeight * 3.4); },
    pin: true,
    pinSpacing: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate: function (self) {
      var n = Math.min(seats.length, Math.floor(self.progress * (seats.length + 1.25)));
      setStep(n);
    },
    onLeave: function () { setStep(seats.length); },
    onLeaveBack: function () { setStep(0); }
  });
  // if the page loads scrolled past the chart (anchor, back button), show the finished state
  requestAnimationFrame(function () { if (st.progress >= 1) setStep(seats.length); });
  // keyboard users: tabbing into a seat never leaves it hidden behind an empty state
  seats.forEach(function (s, i) {
    s.addEventListener('focus', function () { if (i >= filled && !s.matches(':hover')) setStep(Math.max(filled, i + 1)); });
  });
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
