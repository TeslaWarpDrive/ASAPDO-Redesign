/* Sunup to Sundown: shared behaviour (language, menu, jobs filter, forms, secondary effects) */
(function () {
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  /* ---------- English / Español with a soft text morph ---------- */
  var KEY = 'asap-lang';
  function setLang(lang, animate) {
    var nodes = $$('[data-es]');
    var swap = function () {
      nodes.forEach(function (n) {
        if (!n.hasAttribute('data-en')) n.setAttribute('data-en', n.innerHTML);
        n.innerHTML = lang === 'es' ? n.getAttribute('data-es') : n.getAttribute('data-en');
      });
      $$('[data-es-label]').forEach(function (n) {
        if (!n.hasAttribute('data-en-label')) n.setAttribute('data-en-label', n.getAttribute('aria-label') || '');
        n.setAttribute('aria-label', lang === 'es' ? n.getAttribute('data-es-label') : n.getAttribute('data-en-label'));
      });
      $$('[data-es-content]').forEach(function (n) {
        if (!n.hasAttribute('data-en-content')) n.setAttribute('data-en-content', n.getAttribute('content') || '');
        n.setAttribute('content', lang === 'es' ? n.getAttribute('data-es-content') : n.getAttribute('data-en-content'));
      });
      $$('[data-es-placeholder]').forEach(function (n) {
        if (!n.hasAttribute('data-en-placeholder')) n.setAttribute('data-en-placeholder', n.getAttribute('placeholder') || '');
        n.setAttribute('placeholder', lang === 'es' ? n.getAttribute('data-es-placeholder') : n.getAttribute('data-en-placeholder'));
      });
      doc.lang = lang === 'es' ? 'es' : 'en';
      $$('.lang').forEach(function (b) {
        b.setAttribute('aria-pressed', lang === 'es' ? 'true' : 'false');
        b.querySelector('.l-en').classList.toggle('on', lang !== 'es');
        b.querySelector('.l-es').classList.toggle('on', lang === 'es');
      });
      document.dispatchEvent(new CustomEvent('langchange'));
    };
    if (!animate || reduce) { swap(); return; }
    // only morph what is on screen; everything else swaps silently
    var vis = nodes.filter(function (n) { var r = n.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 0; });
    vis.forEach(function (n) { n.classList.add('morph'); });
    setTimeout(function () {
      swap();
      vis.forEach(function (n) { n.classList.add('morph-in'); n.classList.remove('morph'); });
      setTimeout(function () { vis.forEach(function (n) { n.classList.remove('morph-in'); }); }, 360);
    }, 220);
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'es') setLang('es', false);
  $$('.lang').forEach(function (b) {
    b.addEventListener('click', function () {
      var next = doc.lang === 'es' ? 'en' : 'es';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      setLang(next, true);
    });
  });

  /* ---------- phone menu ---------- */
  var mb = $('.menu-btn'), nav = $('.nav');
  if (mb && nav) {
    mb.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      mb.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); mb.focus(); }
    });
  }

  /* ---------- jobs: filter by role and area ---------- */
  $$('[data-jobs]').forEach(function (root) {
    var state = { role: 'all', area: 'all' };
    var items = $$('.job', root);
    var count = $('.jobs-count', root);
    function apply() {
      var shown = 0;
      items.forEach(function (it) {
        var ok = state.role === 'all' || it.getAttribute('data-role') === state.role;
        var was = !it.classList.contains('out');
        it.classList.toggle('out', !ok);
        if (ok) {
          shown++;
          if (!was && !reduce) { it.classList.add('enter'); requestAnimationFrame(function () { requestAnimationFrame(function () { it.classList.remove('enter'); }); }); }
        }
        var ph = it.querySelector('.area-phone');
        if (ph) {
          var area = state.area === 'all' ? root.getAttribute('data-default-area') : state.area;
          var src = root.querySelector('[data-area="' + area + '"]');
          if (src) { ph.textContent = src.getAttribute('data-phone-label'); ph.href = 'tel:' + src.getAttribute('data-tel'); }
        }
      });
      if (count) {
        var es = doc.lang === 'es';
        count.textContent = es ? (shown + (shown === 1 ? ' tipo de puesto' : ' tipos de puesto')) : (shown + (shown === 1 ? ' role' : ' roles'));
      }
    }
    $$('[data-filter]', root).forEach(function (b) {
      b.addEventListener('click', function () {
        var kind = b.getAttribute('data-filter');
        state[kind] = b.getAttribute('data-value');
        $$('[data-filter="' + kind + '"]', root).forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        apply();
      });
    });
    document.addEventListener('langchange', apply);
    apply();
  });

  /* ---------- Round 5: AI steps, suns rise along the arc once on screen (finished state with reduced motion) ---------- */
  var aiSteps = document.querySelector('[data-ai]');
  if (aiSteps) {
    if (reduce || !('IntersectionObserver' in window)) aiSteps.classList.add('in');
    else { var aio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { aiSteps.classList.add('in'); aio.disconnect(); } }); }, { rootMargin: '0px 0px -10% 0px' }); aio.observe(aiSteps); }
  }

  /* ---------- forms: front end only, calm confirmation ---------- */
  $$('form[data-local]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!f.reportValidity()) return;
      var done = document.getElementById(f.getAttribute('data-done'));
      f.hidden = true;
      if (done) { done.hidden = false; done.focus(); }
    });
  });
  $$('[data-reset]').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.getElementById(b.getAttribute('data-reset'));
      b.closest('.done').hidden = true; f.reset(); f.hidden = false; f.querySelector('input,select').focus();
    });
  });

  /* ---------- word-by-word review reveal (outside the day scene) ---------- */
  var qs = $$('.quote[data-reveal]');
  if (qs.length) {
    if (reduce || !('IntersectionObserver' in window)) qs.forEach(function (q) { $$('.w', q).forEach(function (w) { w.classList.add('on'); }); });
    else {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (!en.isIntersecting) return;
          io.unobserve(en.target);
          $$('.w', en.target).forEach(function (w, i) { setTimeout(function () { w.classList.add('on'); }, 28 * i); });
        });
      }, { threshold: 0.4 });
      qs.forEach(function (q) { io.observe(q); });
    }
  }

  /* ---------- team: tie each name to its photo (hover, keyboard focus, tap) ---------- */
  $$('[data-team]').forEach(function (group) {
    var list = group.parentNode.querySelector('[data-team-names]');
    var figs = $$('.tg', group);
    var rows = list ? $$('li[data-person]', list) : [];
    var current = null;
    function nudge(fig) {
      // keep the name plate on screen at the edges of narrow layouts
      var plate = fig.querySelector('.tg-plate'); if (!plate) return;
      fig.style.setProperty('--nudge', '0px');
      var f = fig.getBoundingClientRect(), w = plate.offsetWidth, pad = 10;
      var left = f.left + f.width / 2 - w / 2, right = left + w, max = document.documentElement.clientWidth - pad, n = 0;
      if (left < pad) n = pad - left; else if (right > max) n = max - right;
      fig.style.setProperty('--nudge', n + 'px');
    }
    function on(id) {
      if (current === id) return;
      current = id;
      group.classList.toggle('has-on', !!id);
      figs.forEach(function (f) { var hit = f.getAttribute('data-person') === id; f.classList.toggle('is-on', hit); if (hit) nudge(f); });
      rows.forEach(function (r) { r.classList.toggle('is-on', r.getAttribute('data-person') === id); });
    }
    function off() { on(null); }
    figs.forEach(function (f) {
      var id = f.getAttribute('data-person');
      f.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') on(id); });
      f.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && document.activeElement !== f) off(); });
      f.addEventListener('focus', function () { on(id); });
      f.addEventListener('blur', function () { if (current === id) off(); });
      f.addEventListener('click', function (e) { e.stopPropagation(); on(id); });
      f.addEventListener('keydown', function (e) { if (e.key === 'Escape') { off(); f.blur(); } });
    });
    rows.forEach(function (r) {
      var id = r.getAttribute('data-person');
      r.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') on(id); });
      r.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') off(); });
      r.addEventListener('click', function (e) { e.stopPropagation(); on(current === id ? null : id); });
    });
    document.addEventListener('click', function () { if (document.activeElement && group.contains(document.activeElement)) document.activeElement.blur(); off(); });
    window.addEventListener('resize', function () { figs.forEach(function (f) { if (f.classList.contains('is-on')) nudge(f); }); });
  });

  /* ---------- scroll-linked secondary effects (GSAP) ---------- */
  if (reduce || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  // the team gathers into one group as you arrive
  $$('[data-gather]').forEach(function (group) {
    var people = $$('.tg:not(.lead-tg)', group);
    people.forEach(function (p, i) {
      var a = (i * 137.5) * Math.PI / 180, d = 60 + (i % 3) * 24;
      gsap.fromTo(p, { x: Math.cos(a) * d, y: Math.sin(a) * d * 0.5 + 30, opacity: 0.4 },
        { x: 0, y: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: group, start: 'top 92%', end: 'center 60%', scrub: 0.8 } });
    });
  });

  // founder: slow scroll-zoom into the portrait (kept under 2x of the source pixels)
  $$('[data-zoom]').forEach(function (img) {
    var max = parseFloat(img.getAttribute('data-zoom')) || 1.25;
    gsap.fromTo(img, { scale: 1 }, { scale: max, ease: 'none', scrollTrigger: { trigger: img.closest('[data-zoom-track]') || img, start: 'top 80%', end: 'bottom 30%', scrub: 1 } });
  });
})();
