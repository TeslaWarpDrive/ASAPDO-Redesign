/* Sunup to Sundown: the day (signature scroll effect). Round 4: one day across every industry ASAP staffs.
   The hours come from the markup (data-at / data-h on each .beat, built from DAY in _source/build/content.mjs).
   Hours with footage scrub a webp frame sequence (assets/film/<clip>/{d,m}/NN.webp); hours without footage open a
   typographic window (.film-card). The apartment aerial is only shown around the apartment hours
   (data-apt-from / data-apt-to on .photos); the rest of the day plays over a neutral sky with the sun on its arc.
   GSAP + ScrollTrigger pin the stage; one scrubbed proxy (0..1) drives the clock, the sun on its
   arc, the sky, the photo colour grade, the hour-by-hour photo crossfades and the text plates,
   so it plays forward and backward on touch, wheel, trackpad and keyboard.
   Text plates never fade: they are wiped open and shut with clip-path, so every visible part of a
   plate is fully opaque, and its text only fades in once the plate is (nearly) fully open. */
(function () {
  var day = document.querySelector('.day');
  if (!day) return;
  var stage = day.querySelector('.stage');
  var LIGHT = JSON.parse(document.getElementById('light-data').textContent);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var beats = [].slice.call(stage.querySelectorAll('.beat'));
  var shots = [].slice.call(stage.querySelectorAll('.shot'));
  var frame = stage.querySelector('.frame');
  var photos = stage.querySelector('.photos');
  var warm = stage.querySelector('.grade-warm');
  var dark = stage.querySelector('.grade-dark');
  var glow = stage.querySelector('.sunglow');
  var dialSun = stage.querySelector('.dial-sun');
  var clockT = stage.querySelector('.clock-t');
  var clockM = stage.querySelector('.clock-m');
  var bar = stage.querySelector('.day-progress');
  var sweep = stage.querySelector('.sweep');
  var films = [].slice.call(stage.querySelectorAll('.film'));
  var caps = [].slice.call(stage.querySelectorAll('.film-cap'));
  var base = stage.querySelector('.shot.base img');
  var frameCap = stage.querySelector('.frame-cap');
  var hzSun = stage.querySelector('.hz-sun');
  var aptFrom = photos ? parseFloat(photos.getAttribute('data-apt-from')) : NaN;
  var aptTo = photos ? parseFloat(photos.getAttribute('data-apt-to')) : NaN;

  // scroll progress -> clock hour, read from the beats (data-at, data-h)
  var A = beats.map(function (b) { return [parseFloat(b.getAttribute('data-at')), parseFloat(b.getAttribute('data-h'))]; })
    .filter(function (x) { return !isNaN(x[0]) && !isNaN(x[1]); }).sort(function (x, y) { return x[0] - y[0]; });
  // spacing between hours sets how long each plate and window stays open
  var GAP = 1;
  for (var gi = 1; gi < A.length - 1; gi++) GAP = Math.min(GAP, A[gi + 1][0] - A[gi][0]);
  if (GAP >= 1) GAP = 0.16;
  var P_IN = GAP * 0.31, P_OUT = GAP * 0.47;   // text plates: fully open within P_IN of their hour, shut by P_OUT
  var F_IN = GAP * 0.28, F_OUT = GAP * 0.47;   // footage / typographic windows
  var FIRST = A.length > 1 ? A[1][0] : 0.16;
  function sm(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  function hourAt(p) {
    if (p <= 0) return A[0][1];
    for (var i = 0; i < A.length - 1; i++) {
      if (p <= A[i + 1][0]) { var t = sm(A[i][0], A[i + 1][0], p); return A[i][1] + (A[i + 1][1] - A[i][1]) * t; }
    }
    return A[A.length - 1][1];
  }
  function hx(h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
  function mix(a, b, t) { var x = hx(a), y = hx(b); return '#' + x.map(function (v, i) { return Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0'); }).join(''); }
  function skyAt(h) {
    if (h <= LIGHT[0].h) return LIGHT[0].sky;
    for (var i = 0; i < LIGHT.length - 1; i++) {
      var P = LIGHT[i], Q = LIGHT[i + 1];
      if (h <= Q.h) { var t = (h - P.h) / (Q.h - P.h); return P.sky.map(function (c, j) { return mix(c, Q.sky[j], t); }); }
    }
    return LIGHT[LIGHT.length - 1].sky;
  }
  // photo grade keyframes: hour, brightness, saturation, sepia, warm overlay (colour, opacity), dusk overlay opacity
  var G = [
    [6.0, .80, .78, .18, '#E9A890', .42, .34],
    [8.0, .97, .90, .10, '#F2C4A6', .22, .00],
    [12.0, 1.0, .94, .02, '#FFFFFF', .00, .00],
    [15.5, 1.0, .95, .08, '#F0CFA0', .16, .00],
    [17.6, .96, .98, .22, '#E9A35E', .36, .06],
    [19.6, .62, .70, .10, '#6E5E9E', .30, .52]
  ];
  function gradeAt(h) {
    if (h <= G[0][0]) return G[0];
    for (var i = 0; i < G.length - 1; i++) {
      var P = G[i], Q = G[i + 1];
      if (h <= Q[0]) { var t = (h - P[0]) / (Q[0] - P[0]); return [h, P[1] + (Q[1] - P[1]) * t, P[2] + (Q[2] - P[2]) * t, P[3] + (Q[3] - P[3]) * t, mix(P[4], Q[4], t), P[5] + (Q[5] - P[5]) * t, P[6] + (Q[6] - P[6]) * t]; }
    }
    return G[G.length - 1];
  }
  function fmt(h) {
    var m = Math.round((h % 1) * 60 / 5) * 5, hh = Math.floor(h);
    if (m === 60) { m = 0; hh++; }
    return [(hh % 12 || 12) + ':' + (m < 10 ? '0' : '') + m, hh >= 12 ? 'PM' : 'AM'];
  }

  function applyLight(h) {
    var sky = skyAt(h), s = stage.style, g = gradeAt(h);
    s.setProperty('--sky-a', sky[0]); s.setProperty('--sky-b', sky[1]); s.setProperty('--sky-c', sky[2]);
    if (photos) photos.style.filter = 'brightness(' + g[1].toFixed(3) + ') saturate(' + g[2].toFixed(3) + ') sepia(' + g[3].toFixed(3) + ')';
    if (warm) { warm.style.backgroundColor = g[4]; warm.style.opacity = g[5].toFixed(3); }
    if (dark) dark.style.opacity = g[6].toFixed(3);
    // the sun on its arc (dial + a soft glow in the sky); it becomes the moon after sunset
    var t = Math.min(1, Math.max(0, (h - 6.2) / 13.4)), a = Math.PI * (1 - t);
    if (dialSun) {
      dialSun.setAttribute('cx', (60 + Math.cos(a) * 52).toFixed(2));
      dialSun.setAttribute('cy', (48 - Math.sin(a) * 52).toFixed(2));
      dialSun.classList.toggle('moon', h > 19);
    }
    if (sweep) { sweep.style.setProperty('--ang', (90 + t * 180).toFixed(1) + 'deg'); sweep.style.opacity = (h > 19 ? .3 : 1).toString(); }
    if (glow) { glow.style.setProperty('--gx', (t * 100).toFixed(2) + '%'); glow.style.setProperty('--gy', (70 - Math.sin(Math.PI * t) * 58).toFixed(2) + '%'); glow.style.opacity = (h > 19 ? .25 : .85).toString(); }
    if (hzSun) {
      hzSun.setAttribute('cx', (100 + Math.cos(a) * 80).toFixed(2));
      hzSun.setAttribute('cy', (100 - Math.sin(a) * 80).toFixed(2));
      hzSun.classList.toggle('moon', h > 19);
    }
    stage.classList.toggle('night', h > 18.6);
  }

  // finished state for reduced motion / no GSAP: midday light, every plate visible as a readable stack
  function finished() {
    [].forEach.call(day.querySelectorAll('.beat-photo[data-src], .beat-photo img[data-src]'), function (im) { im.src = im.getAttribute('data-src'); });
    day.classList.add('static');
    applyLight(12);
    beats.forEach(function (b) { b.style.transform = ''; b.style.removeProperty('--tx'); var pl = b.querySelector('.plate'); if (pl) pl.style.clipPath = ''; b.classList.add('is-on'); });
  }

  if (reduce.matches || !window.gsap || !window.ScrollTrigger) { finished(); return; }
  gsap.registerPlugin(ScrollTrigger);

  var W = 0, H = 0, mobile = false;

  // footage windows: webp frame sequences, fetched only as their hour approaches (small set on phones)
  films.forEach(function (f) {
    f._at = parseFloat(f.getAttribute('data-at'));
    f._clip = f.getAttribute('data-clip');
    f._n = parseInt(f.getAttribute('data-n') || '0', 10);
    f._fx = parseFloat(f.getAttribute('data-fx') || '0.5');   // horizontal focus for the cover crop (narrow phone windows)
    f._c = f.querySelector('canvas');
    f._frames = [];
    f._cap = f._clip ? stage.querySelector('.film-cap[data-at="' + f.getAttribute('data-at') + '"]') : null;
  });
  var filmBase = (document.querySelector('link[href*="assets/css/site.css"]') || {}).getAttribute ? document.querySelector('link[href*="assets/css/site.css"]').getAttribute('href').replace('assets/css/site.css', '') : '';
  // nothing of the film is fetched until the visitor starts the day, so it never competes with the first screen
  function loadFilm(f) {
    if (f._loading) return;
    f._loading = true;
    if (!f._clip) { var si = f.querySelector('img[data-src]'); if (si) si.src = si.getAttribute('data-src'); return; }
    var set = mobile ? 'm' : 'd';
    // first, middle and last frames first, then the rest, so a scrub never shows an empty window
    var order = [0, Math.floor(f._n / 2), f._n - 1];
    for (var i = 0; i < f._n; i++) if (order.indexOf(i) < 0) order.push(i);
    order.forEach(function (i) {
      var im = new Image();
      im.decoding = 'async';
      im.onload = function () { f._frames[i] = im; f._dirty = true; render(proxy.p); };
      im.src = filmBase + 'assets/film/' + f._clip + '/' + set + '/' + (i < 10 ? '0' : '') + i + '.webp';
    });
  }
  function nearest(f, i) {
    for (var d = 0; d < f._n; d++) {
      if (f._frames[i - d]) return f._frames[i - d];
      if (f._frames[i + d]) return f._frames[i + d];
    }
    return null;
  }
  function drawFilm(f, x) {
    var c = f._c; if (!c) return;
    var w = Math.round(c.clientWidth * Math.min(1.5, window.devicePixelRatio || 1)), h = Math.round(c.clientHeight * Math.min(1.5, window.devicePixelRatio || 1));
    if (!w || !h) return;
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    var fi = Math.max(0, Math.min(f._n - 1, x * (f._n - 1))), i0 = Math.floor(fi), k = fi - i0;
    var a = nearest(f, i0), b = f._frames[Math.min(f._n - 1, i0 + 1)];
    if (!a) return;
    var g = c.getContext('2d');
    function cover(im) {
      var r = Math.max(w / im.naturalWidth, h / im.naturalHeight), dw = im.naturalWidth * r, dh = im.naturalHeight * r;
      g.drawImage(im, (w - dw) * f._fx, (h - dh) / 2, dw, dh);
    }
    g.globalAlpha = 1; cover(a);
    if (b && b !== a && k > 0.02) { g.globalAlpha = k; cover(b); g.globalAlpha = 1; }
  }
  function loadBase() {
    if (!base || base._loaded) return;
    base._loaded = true;
    if (base.getAttribute('data-srcset')) base.srcset = base.getAttribute('data-srcset');
    base.src = base.getAttribute('data-src');
  }
  var proxy = { p: 0 };
  function measure() { W = stage.clientWidth; H = stage.clientHeight; mobile = W < 760; }
  measure();

  function render(p) {
    var h = hourAt(p);
    applyLight(h);
    var c = fmt(h);
    if (clockT) { clockT.textContent = c[0]; clockM.textContent = c[1]; }
    if (bar) bar.style.setProperty('--p', p.toFixed(4));
    stage.classList.toggle('at-hero', p < FIRST * 0.4);

    // the apartment aerial: only around the apartment hours, over the neutral sky the rest of the day
    var apt = 0;
    if (!isNaN(aptFrom)) {
      apt = sm(aptFrom - P_OUT - 0.02, aptFrom - P_IN, p) * (1 - sm(aptTo + P_IN, aptTo + P_OUT + 0.02, p));
      if (p > aptFrom - 0.2) loadBase();
    }
    if (photos) photos.style.opacity = apt.toFixed(3);
    if (frameCap) { frameCap.style.opacity = apt.toFixed(3); frameCap.style.visibility = apt > 0.01 ? 'visible' : 'hidden'; }
    if (base) base.style.transform = 'scale(' + (1.12 - 0.1 * p).toFixed(4) + ') translate(' + ((0.5 - p) * 2.4).toFixed(2) + '%,' + ((p - 0.5) * 1.2).toFixed(2) + '%)';

    // footage windows open softly at their hour and scrub through their frames while it passes
    films.forEach(function (f) {
      var d = Math.abs(p - f._at), o = 1 - sm(F_IN, F_OUT, d);
      if (f._clip && d < 0.2 && p > 0.004) loadFilm(f);
      f.style.setProperty('--o', o.toFixed(3));
      f.classList.toggle('on', o > 0.005);
      if (o > 0.005 && f._clip) drawFilm(f, sm(f._at - F_OUT, f._at + F_OUT, p));
      var cp = f._cap;
      if (cp) {
        var co = sm(0.82, 1, o);
        cp.classList.toggle('on', co > 0.01);
        cp.style.clipPath = co >= 0.999 ? 'none' : 'inset(0 ' + ((1 - co) * 100).toFixed(1) + '% 0 0 round 12px)';
      }
    });

    // phones: the frame rests under the hero plate, then rises to the top as the day begins
    if (frame && mobile) {
      var heroK = 1 - sm(FIRST * 0.15, FIRST * 0.6, p);
      var drop = Math.max(0, H - frame.offsetHeight - 24 - 12);
      frame.style.transform = 'translateY(' + (drop * heroK).toFixed(1) + 'px)';
    } else if (frame) frame.style.transform = '';

    beats.forEach(function (b) {
      var at = parseFloat(b.getAttribute('data-at')), o, dir;
      if (b.classList.contains('beat-hero')) { o = 1 - sm(FIRST - P_OUT - GAP * 0.2, FIRST - P_OUT, p); dir = -1; }
      else if (at >= 1) { o = sm(0.925, 0.96, p); dir = 1; }
      else { o = 1 - sm(P_IN, P_OUT, Math.abs(p - at)); dir = p < at ? 1 : -1; }
      var plate = b._p || (b._p = b.querySelector('.plate'));
      var cut = ((1 - o) * 100).toFixed(2);
      if (plate) plate.style.clipPath = o >= 0.999 ? 'none' : (dir > 0 ? 'inset(' + cut + '% 0 0 0 round 18px)' : 'inset(0 0 ' + cut + '% 0 round 18px)');
      b.style.setProperty('--tx', sm(0.7, 1, o).toFixed(3));
      var shift = ((1 - o) * 14 * dir).toFixed(1);
      b.style.transform = mobile ? 'translateY(' + shift + 'px)' : 'translateY(calc(-50% + ' + shift + 'px))';
      b.classList.toggle('is-on', o > 0.01);
    });
  }

  // entrance: only the photo settles (a slow 1.05 -> 1 ease). The hero text is never hidden, so the
  // first screen is readable at once, even if animation frames are delayed.
  gsap.from('.day .photos', { scale: 1.05, duration: 1.6, ease: 'power2.out' });

  render(0);
  gsap.to(proxy, {
    p: 1, ease: 'none',
    onUpdate: function () { render(proxy.p); },
    scrollTrigger: {
      trigger: day, start: function () { var hd = document.querySelector('.site-head'); return 'top ' + (hd ? hd.offsetHeight : 0) + 'px'; }, end: function () { return '+=' + Math.round(window.innerHeight * (mobile ? 6.2 : 5.6)); },
      pin: stage, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true,
      onRefresh: function () { measure(); render(proxy.p); }
    }
  });
  window.addEventListener('resize', function () { measure(); render(proxy.p); });
  reduce.addEventListener && reduce.addEventListener('change', function () { location.reload(); });
})();
