/* Every Seat Filled, round 3: "Walk-in", the homepage centerpiece before the seat chart.
   Pinned and scrubbed by scroll, so it runs forwards and backwards:
   1. Each of the eight roles opens in turn from its seat as a framed window (full bleed on phones).
      Footage is scrubbed frame by frame (webp sequences); photos drift in slowly.
   2. Each window docks back into its seat, so the full-team mosaic builds up.
   3. The mosaic collapses into filled seat cards, handing over to the seat chart below.
   No JS or reduced motion: nothing here runs and the HTML shows the still grid with captions.
   Frames load only when the section nears the screen, in the orientation the device needs.
   Round 4: windows are keyed by seat role value in _source/build.mjs (walkMedia). A seat without footage
   renders a typographic placeholder panel (data-panel, no <img>); it drifts like a photo and needs no frames. */
(function () {
  'use strict';
  var sec = document.querySelector('[data-walkin]');
  var ESF = window.ESF || {};
  if (!sec || ESF.reduce || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  var pin = sec.querySelector('.wk__pin');
  var stage = sec.querySelector('.wk__stage');
  var wins = Array.prototype.slice.call(sec.querySelectorAll('.wk__win'));
  var N = wins.length;
  var portrait = window.innerWidth < 761;
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var ease = function (x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var hdrH = function () { var h = document.querySelector('.hdr'); return Math.min(h ? h.offsetHeight : 0, 84); };

  sec.classList.add('is-live');
  var items = wins.map(function (w) {
    var o = { el: w, cell: w.parentNode, img: w.querySelector('img') || w.querySelector('.wk__panel'), film: w.getAttribute('data-film'), still: w.getAttribute('data-still'),
      n: +w.getAttribute('data-n') || 0, frames: [], ctx: null, k: -1, key: '', big: null, seat: null };
    if (o.film) {
      var cv = document.createElement('canvas');
      cv.width = portrait ? 432 : 960; cv.height = portrait ? 768 : 540;
      cv.setAttribute('aria-hidden', 'true');
      o.img.insertAdjacentElement('afterend', cv);
      o.ctx = cv.getContext('2d');
    }
    return o;
  });

  /* ----- frames: fetched once the section is near ----- */
  var loaded = false;
  function load() {
    if (loaded) return; loaded = true;
    items.forEach(function (o) {
      if (o.still && portrait) { var im = new Image(); im.onload = function () { o.img.src = im.src; }; im.src = o.still + '-p.webp'; }
      if (!o.film) return;
      for (var k = 1; k <= o.n; k++) {
        (function (k) {
          var im = new Image();
          im.decoding = 'async';
          im.onload = function () { if (o.k === k - 1 || o.k === -2) draw(o, o.k === -2 ? o.n - 1 : k - 1, true); };
          im.src = o.film + (portrait ? 'p-' : 'l-') + pad(k) + '.webp';
          o.frames[k - 1] = im;
        })(k);
      }
    });
  }
  function draw(o, k, force) {
    if (!o.ctx || (!force && k === o.k)) return;
    o.k = k;
    for (var j = k; j >= 0; j--) { // nearest loaded frame at or before k
      var im = o.frames[j];
      if (im && im.complete && im.naturalWidth) { o.ctx.drawImage(im, 0, 0, o.ctx.canvas.width, o.ctx.canvas.height); return; }
    }
  }
  // fetch only after the reader has started scrolling and the section is within a screen or so
  var near = false, moved = false;
  var go = function () { if (near && moved) load(); };
  var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { near = true; io.disconnect(); go(); } }, { rootMargin: '100% 0px 100% 0px' });
  io.observe(sec);
  window.addEventListener('scroll', function () { moved = true; go(); }, { passive: true, once: true });

  /* ----- geometry ----- */
  var big = { x: 0, y: 0, w: 0, h: 0 }, phone = portrait;
  function measure() {
    sec.style.setProperty('--hdr', hdrH() + 'px');
    phone = window.innerWidth < 761;
    sec.classList.toggle('is-phone', phone);
    var pr = pin.getBoundingClientRect();
    items.forEach(function (o) {
      var r = o.cell.getBoundingClientRect();
      o.seat = { x: r.left - pr.left, y: r.top - pr.top, w: r.width, h: r.height };
      o.key = '';
    });
    if (phone) { big = { x: 0, y: 0, w: pr.width, h: pr.height }; return; }
    var sr = stage.getBoundingClientRect();
    var bw = Math.min(sr.width * 0.8, (sr.height - 24) * 16 / 9), bh = bw * 9 / 16;
    big = { x: (pr.width - bw) / 2, y: sr.top - pr.top + (sr.height - bh) / 2 - 4, w: bw, h: bh };
  }
  function place(o, a, b, t, z) {
    var x = lerp(a.x, b.x, t), y = lerp(a.y, b.y, t), w = lerp(a.w, b.w, t), h = lerp(a.h, b.h, t);
    var key = Math.round(x) + ',' + Math.round(y) + ',' + Math.round(w) + ',' + Math.round(h) + ',' + z;
    if (key === o.key) return;
    o.key = key;
    var s = o.el.style;
    s.width = Math.round(w) + 'px'; s.height = Math.round(h) + 'px';
    s.transform = 'translate3d(' + Math.round(x) + 'px,' + Math.round(y) + 'px,0)';
    s.zIndex = z;
  }

  /* ----- timeline: windows 0 to .78, mosaic hold to .86, collapse into seats to .98 ----- */
  var WIN = 0.78 / N;
  function render(p) {
    var c = clamp((p - 0.86) / 0.12);
    items.forEach(function (o, i) {
      var l = (p - i * WIN) / WIN, el = o.el, t, isBig = false;
      if (l < 0) { // not reached yet: waiting in its seat
        place(o, o.seat, o.seat, 0, 1);
        el.style.opacity = '0';
      } else if (l < 0.22) { // opens from its seat
        t = ease(l / 0.22);
        place(o, o.seat, big, t, 5);
        el.style.opacity = String(clamp(l / 0.06));
        isBig = t > 0.6;
        if (phone) el.style.borderRadius = Math.round(12 * (1 - t)) + 'px';
      } else if (l < 0.8) { // plays
        place(o, big, big, 1, 5);
        el.style.opacity = '1';
        isBig = true;
        if (phone) el.style.borderRadius = '0px';
      } else if (l < 1) { // docks back into its seat
        t = ease((l - 0.8) / 0.2);
        place(o, big, o.seat, t, 4);
        el.style.opacity = '1';
        isBig = t < 0.4;
        if (phone) el.style.borderRadius = Math.round(12 * t) + 'px';
      } else {
        place(o, o.seat, o.seat, 0, 2);
        el.style.opacity = '1';
        if (phone) el.style.borderRadius = '12px';
      }
      el.classList.toggle('is-big', isBig);
      // footage frame or photo drift
      var q = clamp((l - 0.1) / 0.8);
      if (o.film) draw(o, Math.round(q * (o.n - 1)));
      else o.img.style.transform = 'scale(' + (1 + 0.06 * q).toFixed(4) + ')';
      el.style.setProperty('--c', c.toFixed(3));
      el.classList.toggle('is-seat', c > 0.5);
    });
  }

  var anim = gsap.to({ p: 0 }, { p: 1, ease: 'none', paused: true, onUpdate: function () { render(this.targets()[0].p); } });
  measure(); render(0);
  var st = ScrollTrigger.create({
    trigger: pin,
    start: function () { return 'top top+=' + hdrH(); },
    end: function () { return '+=' + Math.round(window.innerHeight * (phone ? 6.5 : 6)); },
    pin: true, pinSpacing: true, anticipatePin: 1, invalidateOnRefresh: true,
    animation: anim, scrub: 0.4,
    onRefresh: function () { measure(); render(anim.progress()); }
  });
  requestAnimationFrame(function () { if (st.progress >= 1) anim.progress(1); });
  if (st.progress > 0) load();
})();
