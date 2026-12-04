/* Sunup to Sundown: the day at the property (signature scroll effect).
   GSAP + ScrollTrigger pin the stage; one scrubbed proxy (0..1) drives clock, sun, light,
   parallax camera, roles and the text plates, so it plays forward and backward on any input. */
(function () {
  var day = document.querySelector('.day');
  if (!day) return;
  var stage = day.querySelector('.stage');
  var LIGHT = JSON.parse(document.getElementById('light-data').textContent);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var layers = [].slice.call(stage.querySelectorAll('[data-depth]'));
  var beats = [].slice.call(stage.querySelectorAll('.beat'));
  var roles = {};
  [].slice.call(stage.querySelectorAll('.role')).forEach(function (g) { roles[g.getAttribute('data-role')] = g; });
  var sunG = stage.querySelector('#sun-g');
  var clockT = stage.querySelector('.clock-t');
  var clockM = stage.querySelector('.clock-m');
  var bar = stage.querySelector('.day-progress');

  // scroll progress -> clock hour and camera focus (scene x)
  var A = [[0, 6.3, 800], [.12, 7.0, 330], [.22, 8.2, 560], [.32, 9.0, 860], [.42, 10.2, 950], [.52, 11.0, 1074], [.62, 12.6, 1150], [.70, 14.0, 1330], [.78, 15.0, 1100], [.85, 16.0, 860], [.92, 17.6, 820], [1, 19.6, 800]];
  function interp(p, col) {
    if (p <= 0) return A[0][col];
    for (var i = 0; i < A.length - 1; i++) {
      if (p <= A[i + 1][0]) {
        var t = (p - A[i][0]) / (A[i + 1][0] - A[i][0]);
        t = t * t * (3 - 2 * t);
        return A[i][col] + (A[i + 1][col] - A[i][col]) * t;
      }
    }
    return A[A.length - 1][col];
  }
  function hx(h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
  function mix(a, b, t) { var x = hx(a), y = hx(b); return '#' + x.map(function (v, i) { return Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0'); }).join(''); }
  function lightAt(h) {
    if (h <= LIGHT[0].h) return LIGHT[0];
    for (var i = 0; i < LIGHT.length - 1; i++) {
      var P = LIGHT[i], Q = LIGHT[i + 1];
      if (h <= Q.h) {
        var t = (h - P.h) / (Q.h - P.h), vars = {};
        for (var k in P.vars) vars[k] = mix(P.vars[k], Q.vars[k], t);
        return { sky: P.sky.map(function (c, j) { return mix(c, Q.sky[j], t); }), vars: vars, lit: P.lit + (Q.lit - P.lit) * t, star: P.star + (Q.star - P.star) * t, lamp: P.lamp + (Q.lamp - P.lamp) * t };
      }
    }
    return LIGHT[LIGHT.length - 1];
  }
  function sm(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  function fmt(h) {
    var m = Math.round((h % 1) * 60 / 5) * 5, hh = Math.floor(h);
    if (m === 60) { m = 0; hh++; }
    var ap = hh >= 12 ? 'PM' : 'AM', h12 = hh % 12 || 12;
    return [h12 + ':' + (m < 10 ? '0' : '') + m, ap];
  }

  function applyLight(h) {
    var L = lightAt(h), s = stage.style;
    s.setProperty('--sky-a', L.sky[0]); s.setProperty('--sky-b', L.sky[1]); s.setProperty('--sky-c', L.sky[2]);
    for (var k in L.vars) s.setProperty('--k-' + k, L.vars[k]);
    s.setProperty('--k-lit', L.lit.toFixed(3)); s.setProperty('--k-star', L.star.toFixed(3)); s.setProperty('--k-lamp', L.lamp.toFixed(3));
    s.setProperty('--k-office', (sm(8.6, 9.2, h) * (1 - sm(17.2, 18, h)) * .55 + sm(17.6, 19.4, h) * .9).toFixed(3));
    s.setProperty('--k-mr', (sm(13.4, 14, h) * (1 - sm(15.4, 16.2, h))).toFixed(3));
    stage.classList.toggle('office-open', h > 8.8 && h < 17.8);
    stage.classList.toggle('fan-on', h > 10.4 && h < 12.4);
    stage.classList.toggle('ready', h > 13.5 && h < 15.2);
    // the sun on its arc; it becomes the moon after sunset
    var t = Math.min(1, Math.max(0, (h - 6.2) / 13.6));
    var x = -100 + t * 1800, y = 640 - Math.sin(Math.PI * t) * 520;
    if (sunG) {
      sunG.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')');
      sunG.querySelector('.sun-disc').setAttribute('fill', h > 19 ? '#F4E6C8' : '#FFC65A');
    }
  }

  // finished state for reduced motion / no GSAP: midday light, every role and plate visible
  function finished() {
    day.classList.add('static');
    applyLight(10.5);
    stage.classList.remove('fan-on');
    Object.keys(roles).forEach(function (k) { roles[k].classList.add('on'); });
    layers.forEach(function (l) { l.style.transform = ''; });
    beats.forEach(function (b) { b.style.opacity = ''; b.style.transform = ''; b.classList.add('is-on'); });
    [].slice.call(stage.querySelectorAll('.quote .w')).forEach(function (w) { w.classList.add('on'); });
  }

  if (reduce.matches || !window.gsap || !window.ScrollTrigger) { finished(); return; }
  gsap.registerPlugin(ScrollTrigger);

  var W = 0, H = 0, mobile = false;
  function measure() { W = stage.clientWidth; H = stage.clientHeight; mobile = W < 760; }
  measure();

  function render(p) {
    var h = interp(p, 1), fx = interp(p, 2);
    applyLight(h);
    var c = fmt(h);
    if (clockT) { clockT.textContent = c[0]; clockM.textContent = c[1]; }
    if (bar) bar.style.setProperty('--p', p.toFixed(4));
    stage.classList.toggle('at-hero', p < 0.05);

    // parallax camera: slice scale, pan toward the role on stage, gentle push-in through the day
    var s = Math.max(W / 1600, H / 900);
    var zoomBase = mobile ? 0.8 : 1;
    var push = 1 + 0.08 * Math.sin(Math.PI * Math.min(1, p * 1.05));
    var off = mobile ? 0 : W * 0.17;               // desktop: subject sits right of the plate
    var heroK = 1 - sm(0.02, 0.1, p);               // phones: scene lifts above the plates after the hero
    var lift = mobile ? -H * 0.4 * (1 - heroK) : 0;
    var vis = (W / (s * zoomBase)) / 2;              // keep the pan inside the drawn scene
    var target = Math.max(-480 + vis, Math.min(2080 - vis, fx - off / (s * zoomBase)));
    if (!mobile) target = Math.max(-480 + vis, Math.min(2080 - vis, fx - off / s));
    layers.forEach(function (l) {
      var d = parseFloat(l.getAttribute('data-depth'));
      var tx = (800 - target) * s * zoomBase * d;
      var sc = zoomBase * (1 + (push - 1) * d);
      l.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,' + (lift * (0.6 + 0.4 * d)).toFixed(1) + 'px,0) scale(' + sc.toFixed(4) + ')';
    });

    // roles on stage
    beats.forEach(function (b) {
      var at = parseFloat(b.getAttribute('data-at')), o;
      if (b.classList.contains('beat-hero')) o = 1 - sm(0.02, 0.06, p);
      else if (at >= 1) o = sm(0.955, 0.985, p);
      else o = 1 - sm(0.028, 0.048, Math.abs(p - at));
      b.style.opacity = o.toFixed(3);
      b.style.transform = mobile ? 'translateY(' + ((1 - o) * 24).toFixed(1) + 'px)' : 'translateY(calc(-50% + ' + ((1 - o) * 28 * (p < at ? 1 : -1)).toFixed(1) + 'px))';
      b.classList.toggle('is-on', o > 0.02);
      var role = b.getAttribute('data-role');
      if (role && roles[role]) roles[role].classList.toggle('on', Math.abs(p - at) < 0.06);
      // word-by-word review reveal, scrubbed by scroll
      var words = b._w || (b._w = [].slice.call(b.querySelectorAll('.quote .w')));
      if (words.length) {
        var k = sm(at - 0.042, at + 0.012, p);
        var n = Math.round(k * words.length);
        for (var i = 0; i < words.length; i++) words[i].classList.toggle('on', i < n);
      }
    });
  }

  // entrance: the community assembles itself, back to front
  var asm = [].slice.call(stage.querySelectorAll('.asm'));
  gsap.set(asm, { opacity: 0, y: function (i) { return 140 + i * 40; } });
  var hero = stage.querySelector('.beat-hero .plate');
  gsap.set(hero, { opacity: 0, y: 24 });
  var intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro.to(asm, { opacity: 1, y: 0, duration: 1.3, stagger: 0.14 })
    .to(hero, { opacity: 1, y: 0, duration: 0.8 }, 0.35);

  var proxy = { p: 0 };
  render(0);
  gsap.to(proxy, {
    p: 1, ease: 'none',
    onUpdate: function () { render(proxy.p); },
    scrollTrigger: {
      trigger: day, start: 'top top', end: function () { return '+=' + Math.round(window.innerHeight * (mobile ? 7 : 6.5)); },
      pin: stage, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true,
      onRefresh: function () { measure(); render(proxy.p); }
    }
  });
  window.addEventListener('resize', function () { measure(); render(proxy.p); });
  reduce.addEventListener && reduce.addEventListener('change', function () { location.reload(); });
})();
