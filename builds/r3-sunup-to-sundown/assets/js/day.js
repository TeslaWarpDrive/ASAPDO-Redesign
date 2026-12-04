/* Sunup to Sundown, round 3: the day at the property (signature scroll effect).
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

  // scroll progress -> clock hour
  var A = [[0, 6.3], [.16, 7.0], [.32, 9.0], [.48, 11.0], [.64, 14.0], [.80, 16.0], [1, 19.6]];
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
    if (glow) { glow.style.setProperty('--gx', (t * 100).toFixed(2) + '%'); glow.style.setProperty('--gy', (70 - Math.sin(Math.PI * t) * 58).toFixed(2) + '%'); glow.style.opacity = (h > 19 ? .25 : .85).toString(); }
    stage.classList.toggle('night', h > 18.6);
  }

  // finished state for reduced motion / no GSAP: midday light, every plate visible as a readable stack
  function finished() {
    day.classList.add('static');
    applyLight(12);
    shots.forEach(function (sh, i) { sh.style.opacity = i === 0 ? '1' : '0'; });
    beats.forEach(function (b) { b.style.transform = ''; b.style.removeProperty('--tx'); var pl = b.querySelector('.plate'); if (pl) pl.style.clipPath = ''; b.classList.add('is-on'); });
  }

  if (reduce.matches || !window.gsap || !window.ScrollTrigger) { finished(); return; }
  gsap.registerPlugin(ScrollTrigger);

  var W = 0, H = 0, mobile = false;
  function measure() { W = stage.clientWidth; H = stage.clientHeight; mobile = W < 760; }
  measure();

  function render(p) {
    var h = hourAt(p);
    applyLight(h);
    var c = fmt(h);
    if (clockT) { clockT.textContent = c[0]; clockM.textContent = c[1]; }
    if (bar) bar.style.setProperty('--p', p.toFixed(4));
    stage.classList.toggle('at-hero', p < 0.05);

    // photos: each later shot fades in on top of the one before, so the frame is never see-through.
    // The shot on stage drifts slowly (scale 1.06 -> 1.0) as its hour passes: one quiet movement.
    shots.forEach(function (sh) {
      var at = parseFloat(sh.getAttribute('data-at'));
      var o = at === 0 ? 1 : sm(at - 0.075, at - 0.03, p);
      sh.style.opacity = o.toFixed(3);
      var k = sm(at - 0.08, at + 0.12, p);
      var im = sh._i || (sh._i = sh.querySelector('img'));
      if (im) im.style.transform = 'scale(' + (1.06 - 0.06 * k).toFixed(4) + ') translateX(' + ((0.5 - k) * 1.6).toFixed(2) + '%)';
    });

    // phones: the frame rests under the hero plate, then rises to the top as the day begins
    if (frame && mobile) {
      var heroK = 1 - sm(0.02, 0.1, p);
      var drop = Math.max(0, H - frame.offsetHeight - 24 - 12);
      frame.style.transform = 'translateY(' + (drop * heroK).toFixed(1) + 'px)';
    } else if (frame) frame.style.transform = '';

    beats.forEach(function (b) {
      var at = parseFloat(b.getAttribute('data-at')), o, dir;
      if (b.classList.contains('beat-hero')) { o = 1 - sm(0.025, 0.07, p); dir = -1; }
      else if (at >= 1) { o = sm(0.925, 0.96, p); dir = 1; }
      else { o = 1 - sm(0.05, 0.075, Math.abs(p - at)); dir = p < at ? 1 : -1; }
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

  var proxy = { p: 0 };
  render(0);
  gsap.to(proxy, {
    p: 1, ease: 'none',
    onUpdate: function () { render(proxy.p); },
    scrollTrigger: {
      trigger: day, start: function () { var hd = document.querySelector('.site-head'); return 'top ' + (hd ? hd.offsetHeight : 0) + 'px'; }, end: function () { return '+=' + Math.round(window.innerHeight * (mobile ? 4.2 : 3.8)); },
      pin: stage, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true,
      onRefresh: function () { measure(); render(proxy.p); }
    }
  });
  window.addEventListener('resize', function () { measure(); render(proxy.p); });
  reduce.addEventListener && reduce.addEventListener('change', function () { location.reload(); });
})();
