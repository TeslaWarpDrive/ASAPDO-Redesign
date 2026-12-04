/* Every Seat Filled, round 3: three more homepage scroll moments.
   1. Journey: a request ticket rides a track through four stations (call, interview, match, on site).
   2. Seal: four credentials spin in and lock into one seal around "Since 2010".
   3. Coverage: Texas and Georgia resolve as dot maps; each branch's service area blooms in turn.
   All are scrubbed by scroll, so they run forwards and backwards. The HTML is authored in the
   finished state: with reduced motion or no JS nothing here runs and every moment is shown whole.
   A moment pins only when it fits the screen; otherwise it plays as it scrolls through (no pin). */
(function () {
  'use strict';
  var ESF = window.ESF || {};
  var secs = document.querySelectorAll('[data-moment]');
  if (!secs.length || ESF.reduce || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var seg = function (t, a, b) { return clamp((t - a) / (b - a)); };
  var easeOut = function (x) { return 1 - Math.pow(1 - x, 3); };
  var hdrH = function () { var h = document.querySelector('.hdr'); return Math.min(h ? h.offsetHeight : 0, 84); };
  var wide = window.matchMedia('(min-width: 761px)');

  // Shared mount: decides pin or flow, then drives `render(progress)` (or a timeline) with a smoothed scrub.
  function mount(sec, len, render, timeline, flow) {
    sec.classList.add('is-live');
    var pin = sec.querySelector('.moment__pin');
    var inner = pin.querySelector('.wrap');
    // pin only if it fits the screen, and never when it mounts above the viewport (anchor jump, back button):
    // adding pin spacing above the reader would push the page they are reading.
    var above = sec.getBoundingClientRect().bottom < 0;
    var fits = !above && inner.offsetHeight + 40 <= window.innerHeight - hdrH();
    if (!fits) sec.classList.add('is-flow');
    var anim = timeline || gsap.to({ p: 0 }, { p: 1, ease: 'none', paused: true, onUpdate: function () { render(this.targets()[0].p); } });
    if (!timeline) render(0);
    var cfg = fits ? {
      trigger: pin, start: function () { return 'top top+=' + hdrH(); },
      end: function () { return '+=' + Math.round(window.innerHeight * len); },
      pin: true, pinSpacing: true, anticipatePin: 1, invalidateOnRefresh: true
    } : { trigger: sec.querySelector(flow[0]) || sec, start: flow[1], end: flow[2], invalidateOnRefresh: true };
    cfg.animation = anim;
    cfg.scrub = 0.5;
    var st = ScrollTrigger.create(cfg);
    // landing below the moment (anchor link, back button): show it finished
    requestAnimationFrame(function () { if (st.progress >= 1) anim.progress(1); });
    return st;
  }

  /* ---------- 1. Journey ---------- */
  function journey(sec) {
    var steps = sec.querySelectorAll('.jr__steps li');
    var rows = sec.querySelectorAll('.jr__rows li');
    var status = sec.querySelector('.jr__status');
    var ticket = sec.querySelector('.jr__ticket');
    var list = sec.querySelector('.jr__steps');
    var lastX = -1;
    mount(sec, 2.2, function (p) {
      var t = clamp(p * 1.12); // a little dwell on "On site" at the end
      sec.style.setProperty('--jp', t.toFixed(4));
      for (var i = 0; i < steps.length; i++) steps[i].classList.toggle('is-on', t >= i / 3 - 0.001);
      rows[0].classList.toggle('is-on', t > 0.04);
      rows[1].classList.toggle('is-on', t >= 1 / 3);
      rows[2].classList.toggle('is-on', t >= 2 / 3);
      status.classList.toggle('is-on', t >= 0.999);
      var x = 0;
      if (wide.matches) {
        var travel = list.offsetWidth - steps[0].offsetWidth;
        x = Math.round(travel * t);
      }
      if (x !== lastX) { ticket.style.transform = x ? 'translate3d(' + x + 'px,0,0)' : ''; lastX = x; }
    }, null, ['.jr__rail', 'top 80%', 'bottom 65%']);
  }

  /* ---------- 2. Seal ---------- */
  function seal(sec) {
    var svg = sec.querySelector('.seal');
    var labs = svg.querySelectorAll('.seal__lab');
    var items = sec.querySelectorAll('[data-seal-item]');
    var tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    tl.fromTo(svg.querySelectorAll('.seal__ring'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, stagger: 0.15, ease: 'none' }, 0)
      .fromTo(svg.querySelector('.seal__dash'), { rotation: -120, svgOrigin: '200 200', opacity: 0 }, { rotation: 0, svgOrigin: '200 200', opacity: 1, duration: 1 }, 0.1);
    var spins = [-75, 75, -75, 75];
    labs.forEach(function (g, i) {
      tl.fromTo(g, { rotation: spins[i], svgOrigin: '200 200', opacity: 0 },
        { rotation: 0, svgOrigin: '200 200', opacity: 1, duration: 0.6 }, 0.35 + i * 0.28);
    });
    tl.fromTo(svg.querySelectorAll('.seal__pips circle'), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, transformOrigin: '50% 50%', duration: 0.3, stagger: 0.06 }, 1.3)
      .fromTo(svg.querySelector('.seal__core'), { scale: 0.55, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, transformOrigin: '50% 50%', duration: 0.6, ease: 'back.out(1.4)' }, 1.45)
      .to({}, { duration: 0.35 }); // hold the finished seal briefly
    var total = tl.duration();
    var at = [0.95, 1.23, 1.51, 1.79].map(function (s) { return s / total; });
    tl.eventCallback('onUpdate', function () {
      var p = tl.progress();
      items.forEach(function (li, i) { li.classList.toggle('is-on', p >= at[i]); });
    });
    mount(sec, 1.8, null, tl, ['.seal', 'top 85%', 'bottom 45%']);
    tl.progress(0.0001).progress(0); // render the start state and sync the legend
  }

  /* ---------- 3. Coverage ---------- */
  function coverage(sec) {
    var STEP = { dallas: 0, 'mid-cities': 1, houston: 2, woodlands: 2.25, atlanta: 3 };
    var land = sec.querySelector('.cov__land');
    var edges = sec.querySelectorAll('.cov__edge');
    var parts = Object.keys(STEP).map(function (id) {
      var halo = sec.querySelector('[data-halo="' + id + '"]');
      return {
        id: id, k: STEP[id], R: parseFloat(halo.getAttribute('data-r')), halo: halo,
        ring: sec.querySelector('[data-ring="' + id + '"]'),
        pin: sec.querySelector('[data-pin="' + id + '"]'),
        lbl: sec.querySelector('[data-lbl="' + id + '"]'),
        li: sec.querySelector('[data-area="' + id + '"]'),
        last: -1
      };
    });
    mount(sec, 2.2, function (t) {
      var d = seg(t, 0, 0.22);
      edges.forEach(function (e) { e.style.strokeDashoffset = (1 - d).toFixed(3); });
      land.style.opacity = (0.15 + 0.85 * d).toFixed(3);
      parts.forEach(function (o) {
        var s = 0.2 + o.k * 0.17;
        var e = easeOut(seg(t, s, s + 0.2));
        var r = +(o.R * e).toFixed(1);
        if (r === o.last) return;
        o.last = r;
        o.halo.setAttribute('r', r);
        o.ring.setAttribute('r', r);
        o.ring.style.opacity = (0.45 * e).toFixed(3);
        o.pin.style.opacity = e > 0.01 ? 1 : 0;
        o.pin.style.transform = 'scale(' + (0.4 + 0.6 * Math.min(1, e * 2)).toFixed(3) + ')';
        if (o.lbl) o.lbl.classList.toggle('is-on', e > 0.15);
        if (o.li) o.li.classList.toggle('is-on', e > 0.5);
      });
    }, null, ['.cov__map', 'top 85%', 'bottom 35%']);
    parts.forEach(function (o) { o.pin.style.transformBox = 'fill-box'; o.pin.style.transformOrigin = '50% 50%'; });
  }

  var run = { journey: journey, seal: seal, coverage: coverage };
  // Mount each moment only as it nears the screen: nothing above the fold is touched at load.
  var io = new IntersectionObserver(function (ents) {
    ents.forEach(function (en) {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      var f = run[en.target.getAttribute('data-moment')];
      if (f) { f(en.target); ScrollTrigger.refresh(); }
    });
  }, { rootMargin: '120% 0px 120% 0px' });
  secs.forEach(function (sec) { io.observe(sec); });
})();
