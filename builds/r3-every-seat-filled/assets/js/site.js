/* Every Seat Filled: shared behaviour (i18n, header, magnetic doors, proof band, branch status, jobs FLIP, request form) */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var ESF = (window.ESF = window.ESF || {});
  ESF.reduce = reduce;

  /* ---------- i18n: EN / ES with a crossfade ---------- */
  var DICT = {
    en: {
      open: 'Open now', until: 'until 5:00 PM', closed: 'Closed', opens: 'opens',
      today: 'today', tomorrow: 'tomorrow', monday: 'Monday', at8: 'at 8:00 AM',
      filled: 'of 8 seats filled', match: 'role types match', all: 'All',
      langBtn: 'ES', langLabel: 'ES, ver en español', fromChart: 'Pre-selected from the team chart: ',
      none: 'Tap seats in the team chart to pre-select roles, or choose them below.'
    },
    es: {
      open: 'Abierto ahora', until: 'hasta las 5:00 PM', closed: 'Cerrado', opens: 'abre',
      today: 'hoy', tomorrow: 'mañana', monday: 'el lunes', at8: 'a las 8:00 AM',
      filled: 'de 8 puestos cubiertos', match: 'tipos de puesto coinciden', all: 'Todos',
      langBtn: 'EN', langLabel: 'EN, view in English', fromChart: 'Preseleccionado desde el organigrama: ',
      none: 'Toque los puestos del organigrama para preseleccionar roles, o elíjalos abajo.'
    }
  };
  ESF.lang = 'en';
  try { if (localStorage.getItem('esf-lang') === 'es') ESF.lang = 'es'; } catch (e) {}
  ESF.t = function (k) { return (DICT[ESF.lang] || DICT.en)[k] || DICT.en[k]; };
  var listeners = [];
  ESF.onLang = function (fn) { listeners.push(fn); };

  function swapLang(lang) {
    document.querySelectorAll('[data-es]').forEach(function (el) {
      if (!el.hasAttribute('data-en')) el.setAttribute('data-en', el.innerHTML);
      el.innerHTML = lang === 'es' ? el.getAttribute('data-es') : el.getAttribute('data-en');
    });
    ['placeholder', 'aria-label', 'content', 'title', 'alt'].forEach(function (attr) {
      document.querySelectorAll('[data-es-' + attr + ']').forEach(function (el) {
        var key = 'data-en-' + attr;
        if (!el.hasAttribute(key)) el.setAttribute(key, el.getAttribute(attr) || '');
        el.setAttribute(attr, lang === 'es' ? el.getAttribute('data-es-' + attr) : el.getAttribute(key));
      });
    });
    doc.lang = lang === 'es' ? 'es' : 'en';
    ESF.lang = lang;
    document.querySelectorAll('.lang').forEach(function (b) {
      b.textContent = ESF.t('langBtn');
      b.setAttribute('aria-label', ESF.t('langLabel'));
      b.setAttribute('lang', lang === 'es' ? 'en' : 'es');
    });
    listeners.forEach(function (fn) { fn(lang); });
  }
  function setLang(lang, animate) {
    try { localStorage.setItem('esf-lang', lang); } catch (e) {}
    if (!animate || reduce) { swapLang(lang); return; }
    doc.classList.add('i18n-fade', 'i18n-out');
    setTimeout(function () {
      swapLang(lang);
      requestAnimationFrame(function () { doc.classList.remove('i18n-out'); });
      setTimeout(function () { doc.classList.remove('i18n-fade'); }, 260);
    }, 180);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.lang');
    if (b) { e.preventDefault(); setLang(ESF.lang === 'es' ? 'en' : 'es', true); }
  });

  /* ---------- header: shadow, condense, phone two-door bar, menu ---------- */
  var hdr = document.querySelector('.hdr');
  if (hdr) {
    var ticking = false;
    var onScroll = function () {
      var y = window.scrollY;
      hdr.classList.toggle('is-scrolled', y > 4);
      hdr.classList.toggle('is-condensed', y > 220);
      ticking = false;
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
    var mb = hdr.querySelector('.menu-btn'), mn = document.getElementById('mnav');
    if (mb && mn) mb.addEventListener('click', function () {
      var open = mb.getAttribute('aria-expanded') !== 'true';
      mb.setAttribute('aria-expanded', String(open));
      mn.classList.toggle('is-open', open);
    });
  }

  /* ---------- magnetic two-door buttons (desktop only) ---------- */
  if (fine && !reduce) {
    document.querySelectorAll('.magnet').forEach(function (m) {
      var btn = m.firstElementChild; if (!btn) return;
      var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
      function loop() {
        cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18;
        btn.style.transform = 'translate(' + cx.toFixed(2) + 'px,' + cy.toFixed(2) + 'px)';
        if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) raf = requestAnimationFrame(loop); else raf = 0;
      }
      m.addEventListener('pointermove', function (e) {
        var r = m.getBoundingClientRect();
        tx = (e.clientX - (r.left + r.width / 2)) * 0.28;
        ty = (e.clientY - (r.top + r.height / 2)) * 0.4;
        if (!raf) raf = requestAnimationFrame(loop);
      });
      m.addEventListener('pointerleave', function () { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(loop); });
    });
  }

  /* ---------- proof band: hairlines draw in, faint shader shimmer ---------- */
  document.querySelectorAll('.trust').forEach(function (band) {
    if (reduce || !('IntersectionObserver' in window)) { band.classList.add('is-drawn'); return; }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { band.classList.add('is-drawn'); io.disconnect(); } });
    }, { threshold: 0.35 });
    io.observe(band);
    var cv = band.querySelector('canvas');
    if (cv) shimmer(cv, band);
  });
  function shimmer(cv, band) {
    var gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) { cv.remove(); return; }
    var vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    var fs = 'precision mediump float;uniform vec2 r;uniform float t;' +
      'float n(vec2 p){return sin(p.x*1.7+t*.35)*.5+sin(p.y*3.1-t*.22+p.x*.6)*.5;}' +
      'void main(){vec2 uv=gl_FragCoord.xy/r;float x=uv.x*6.;' +
      'float band=smoothstep(.0,.35,sin(x*.55-t*.45+n(uv*2.)*.9)*.5+.5);' +
      'float edge=pow(1.-abs(uv.y-.5)*2.,1.6);' +
      'vec3 c=mix(vec3(.902,.933,.988),vec3(.83,.89,.98),band);' +
      'float a=band*edge*.55;gl_FragColor=vec4(c*a,a);}';
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.remove(); return; }
    gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var ur = gl.getUniformLocation(pr, 'r'), ut = gl.getUniformLocation(pr, 't');
    var visible = false, start = performance.now(), raf = 0;
    function size() { var dpr = Math.min(window.devicePixelRatio || 1, 1.5); cv.width = band.clientWidth * dpr; cv.height = band.clientHeight * dpr; gl.viewport(0, 0, cv.width, cv.height); }
    function frame(now) {
      if (!visible || document.hidden) { raf = 0; return; }
      gl.uniform2f(ur, cv.width, cv.height); gl.uniform1f(ut, (now - start) / 1000);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(frame);
    }
    size(); window.addEventListener('resize', size);
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); }).observe(band);
    document.addEventListener('visibilitychange', function () { if (!document.hidden && visible && !raf) raf = requestAnimationFrame(frame); });
  }

  /* ---------- branch cards: live open / closed from office hours ---------- */
  function officeState(tz) {
    var parts = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false })
      .formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
    var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday);
    var mins = (parseInt(parts.hour, 10) % 24) * 60 + parseInt(parts.minute, 10);
    var weekday = day >= 1 && day <= 5;
    if (weekday && mins >= 480 && mins < 1020) return { open: true };
    var when;
    if (weekday && mins < 480) when = ESF.t('today');
    else if (day >= 1 && day <= 4) when = ESF.t('tomorrow');
    else when = ESF.t('monday');
    return { open: false, when: when };
  }
  function renderStatus() {
    document.querySelectorAll('[data-tz]').forEach(function (el) {
      var s = officeState(el.getAttribute('data-tz'));
      el.classList.toggle('is-open', s.open);
      var txt = s.open ? ESF.t('open') + ' · ' + ESF.t('until') : ESF.t('closed') + ' · ' + ESF.t('opens') + ' ' + s.when + ' ' + ESF.t('at8');
      el.innerHTML = '<i aria-hidden="true"></i>' + txt;
    });
  }
  renderStatus(); setInterval(renderStatus, 60000); ESF.onLang(renderStatus);

  /* ---------- jobs: filter by role and area, FLIP re-sort ---------- */
  var jobs = document.querySelector('[data-jobs]');
  if (jobs) {
    var items = Array.prototype.slice.call(jobs.querySelectorAll('.job'));
    var state = { role: 'all', area: 'all' };
    var status = document.querySelector('[data-jobs-status]');
    var apply = function () {
      var flip = window.Flip && !reduce;
      var fstate = flip ? Flip.getState(items) : null;
      var match = [], rest = [];
      items.forEach(function (it) {
        var okRole = state.role === 'all' || it.getAttribute('data-group') === state.role;
        var okArea = state.area === 'all' || (' ' + it.getAttribute('data-areas') + ' ').indexOf(' ' + state.area + ' ') > -1;
        var ok = okRole && okArea;
        it.classList.toggle('is-dim', !ok);
        it.setAttribute('aria-hidden', ok ? 'false' : 'true');
        it.querySelectorAll('a').forEach(function (a) { a.tabIndex = ok ? 0 : -1; });
        (ok ? match : rest).push(it);
        var near = it.querySelector('[data-near]');
        if (near) {
          var which = state.area === 'all' ? near.getAttribute('data-default') : state.area;
          near.querySelectorAll('[data-area-line]').forEach(function (l) { l.hidden = l.getAttribute('data-area-line') !== which; });
        }
      });
      match.concat(rest).forEach(function (it) { jobs.appendChild(it); });
      if (status) status.textContent = match.length + ' / ' + items.length + ' ' + ESF.t('match');
      if (flip) Flip.from(fstate, { duration: 0.55, ease: 'power2.inOut', stagger: 0.02 });
    };
    document.querySelectorAll('[data-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var kind = btn.getAttribute('data-filter');
        state[kind] = btn.getAttribute('data-value');
        document.querySelectorAll('[data-filter="' + kind + '"]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        apply();
      });
    });
    ESF.onLang(function () { apply(); });
    apply();
  }

  /* ---------- request form: roles sync, front-end only confirmation ---------- */
  var form = document.querySelector('[data-request]');
  ESF.selected = [];
  try { ESF.selected = JSON.parse(sessionStorage.getItem('esf-roles') || '[]'); } catch (e) {}
  ESF.syncRoles = function (roles, fromChart) {
    ESF.selected = roles.slice();
    try { sessionStorage.setItem('esf-roles', JSON.stringify(roles)); } catch (e) {}
    if (!form) return;
    form.querySelectorAll('input[name="role"]').forEach(function (c) { c.checked = roles.indexOf(c.value) > -1; });
    var note = document.querySelector('[data-req-from]');
    if (note) {
      if (roles.length) { note.textContent = ESF.t('fromChart') + roles.map(roleLabel).join(', '); note.classList.add('is-on'); }
      else if (fromChart) { note.textContent = ESF.t('none'); note.classList.add('is-on'); }
      else note.classList.remove('is-on');
    }
  };
  function roleLabel(v) {
    var c = form && form.querySelector('input[name="role"][value="' + v + '"]');
    var l = c && c.closest('label');
    return l ? l.textContent.trim() : v;
  }
  document.querySelectorAll('.req__open').forEach(function (b) {
    b.addEventListener('click', function () {
      var sec = b.closest('.req'); sec.classList.add('is-open'); b.setAttribute('aria-expanded', 'true');
      relayout();
      var first = sec.querySelector('.req__more input, .req__more select'); if (first) first.focus();
    });
  });
  // the home form grows when it opens: re-measure the pinned moments below it
  function relayout() { if (window.ScrollTrigger) setTimeout(function () { ScrollTrigger.refresh(); }, 40); }
  ESF.openRequest = function () {
    var sec = document.getElementById('request'); if (!sec) return;
    if (sec.classList.contains('is-open')) return;
    sec.classList.add('is-open');
    var b = sec.querySelector('.req__open'); if (b) b.setAttribute('aria-expanded', 'true');
    relayout();
  };
  if (form) {
    var params = new URLSearchParams(location.search);
    if (params.get('roles')) ESF.selected = params.get('roles').split(',');
    if (ESF.selected.length) ESF.syncRoles(ESF.selected, true);
    form.addEventListener('change', function (e) {
      if (e.target.name === 'role') {
        var r = []; form.querySelectorAll('input[name="role"]:checked').forEach(function (c) { r.push(c.value); });
        ESF.selected = r;
        try { sessionStorage.setItem('esf-roles', JSON.stringify(r)); } catch (er) {}
        document.dispatchEvent(new CustomEvent('esf:roles', { detail: r }));
      }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.classList.add('is-done');
      var done = form.querySelector('.form-done');
      if (done) { done.setAttribute('tabindex', '-1'); done.focus(); }
    });
    ESF.onLang(function () { if (ESF.selected.length) ESF.syncRoles(ESF.selected); });
  }
  document.querySelectorAll('form[data-plain]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault(); f.classList.add('is-done');
      var d = f.querySelector('.form-done'); if (d) { d.setAttribute('tabindex', '-1'); d.focus(); }
    });
  });

  // Round 5: the AI section's three seats fill once the section is on screen (finished state with reduced motion).
  var ai = document.querySelector('.ai');
  if (ai) {
    if (reduce || !('IntersectionObserver' in window)) ai.classList.add('ai--still');
    else { var aio = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { ai.classList.add('is-in'); aio.disconnect(); } }); }, { threshold: 0.35 }); aio.observe(ai); }
  }

  if (ESF.lang === 'es') swapLang('es');
})();
