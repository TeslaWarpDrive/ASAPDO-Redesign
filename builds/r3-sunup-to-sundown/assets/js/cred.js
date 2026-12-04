/* Credentials at golden hour (home). One scrubbed ScrollTrigger: the sun's arc draws, each credential
   rises from the horizon and settles on the arc (or into a stack on phones), the legend lights as each
   one lands, and the "Since 2010" sun rises last. Plays backward; reduced motion shows the finished state.
   The marks themselves are never scaled out of proportion, recoloured or animated beyond moving their plates. */
(function () {
  var sec = document.querySelector('.cred');
  if (!sec) return;
  var sky = sec.querySelector('.cred-sky'), sun = sec.querySelector('.cred-sun'), glow = sec.querySelector('.cred-glow');
  var arc = sec.querySelector('.cred-arc'), path = arc && arc.querySelector('path');
  var plates = [].slice.call(sky.querySelectorAll('.cp'));
  var legend = {};
  [].forEach.call(sec.querySelectorAll('.cred-legend li'), function (li) { legend[li.getAttribute('data-cred')] = li; });
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  function sm(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  function out(t) { return 1 - Math.pow(1 - t, 3); }

  var W = 0, H = 0, R = 130, slots = [], cur = 1;
  function layout() {
    W = sky.clientWidth;
    var mobile = W < 700;
    var sz = plates.map(function (p) { return [p.offsetWidth, p.offsetHeight]; });
    R = mobile ? 84 : Math.max(104, Math.min(130, W * 0.11));
    slots = [];
    if (!mobile) {
      sky.style.height = '';
      H = sky.clientHeight;
      var maxW = Math.max.apply(null, sz.map(function (s) { return s[0]; }));
      var rx = W / 2 - maxW / 2 - 4, ry = H - sz[0][1] / 2 - 6;
      plates.forEach(function (p, i) {
        var a = parseFloat(p.getAttribute('data-at')) * Math.PI / 180;
        slots.push({ x: W / 2 + Math.cos(a) * rx, y: Math.min(H - Math.sin(a) * ry, H - sz[i][1] / 2 - 16), w: sz[i][0], h: sz[i][1] });
      });
      if (path) path.setAttribute('d', 'M' + (W / 2 - rx).toFixed(1) + ' ' + H + ' A ' + rx.toFixed(1) + ' ' + ry.toFixed(1) + ' 0 0 1 ' + (W / 2 + rx).toFixed(1) + ' ' + H);
    } else {
      // phones: the BBB seal on top, then two rows of two, then the sun on the horizon
      var g = 12, c = (W - 12) / 4, y = sz[0][1] / 2;
      slots.push({ x: W / 2, y: y, w: sz[0][0], h: sz[0][1] });
      y = sz[0][1] + g;
      for (var r = 1; r < plates.length; r += 2) {
        var hh = Math.max(sz[r][1], sz[r + 1] ? sz[r + 1][1] : 0);
        slots.push({ x: c, y: y + hh / 2, w: sz[r][0], h: sz[r][1] });
        if (sz[r + 1]) slots.push({ x: W - c, y: y + hh / 2, w: sz[r + 1][0], h: sz[r + 1][1] });
        y += hh + g;
      }
      H = Math.round(y + R + 18);
      sky.style.height = H + 'px';
      if (path) path.setAttribute('d', 'M6 ' + H + ' A ' + (W / 2 - 6) + ' ' + (H - 8) + ' 0 0 1 ' + (W - 6) + ' ' + H);
    }
    if (arc) arc.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    sun.style.width = sun.style.height = (2 * R) + 'px';
    sun.style.marginLeft = (-R) + 'px';
  }

  function render(p) {
    cur = p;
    if (path) path.style.setProperty('--draw', (1 - sm(0, 0.24, p)).toFixed(4));
    if (glow) glow.style.setProperty('--glow', (0.3 + 0.7 * sm(0.1, 0.95, p)).toFixed(3));
    var ks = sm(0.62, 0.92, p);
    sun.style.bottom = (-R - (1 - ks) * (R + 8)).toFixed(1) + 'px';
    plates.forEach(function (pl, i) {
      var s = slots[i]; if (!s) return;
      var k = sm(0.06 + i * 0.11, 0.38 + i * 0.11, p);
      var sx = W / 2 + (s.x - W / 2) * 0.6, sy = H + s.h / 2 + 12;
      var x = sx + (s.x - sx) * sm(0, 1, k), y = sy + (s.y - sy) * out(k);
      pl.style.transform = 'translate(' + (x - s.w / 2).toFixed(1) + 'px,' + (y - s.h / 2).toFixed(1) + 'px)';
      var li = legend[pl.getAttribute('data-cred')];
      if (li) li.classList.toggle('on', k > 0.97);
    });
  }

  function finished() { layout(); render(1); }
  function relayout() { layout(); render(cur); }
  [].forEach.call(sky.querySelectorAll('img'), function (im) { if (!im.complete) im.addEventListener('load', relayout); });
  window.addEventListener('load', relayout);
  window.addEventListener('resize', relayout);

  if (reduce.matches || !window.gsap || !window.ScrollTrigger) { finished(); return; }
  gsap.registerPlugin(ScrollTrigger);
  layout(); render(0);
  var proxy = { p: 0 };
  gsap.to(proxy, {
    p: 1, ease: 'none', onUpdate: function () { render(proxy.p); },
    scrollTrigger: { trigger: sky, start: 'top 90%', end: 'bottom 72%', scrub: 0.6, invalidateOnRefresh: true, onRefresh: function () { layout(); render(proxy.p); } }
  });
})();
