/* Right People, Right Now: shared behaviour (language, menu, jobs filter, forms, pause controls) */
(function () {
  var d = document.documentElement;

  /* ---- EN / ES ---- */
  function setLang(l) {
    d.dataset.lang = l; d.lang = l;
    try { localStorage.setItem("asap-lang", l); } catch (e) {}
    if (d.dataset.titleEs && d.dataset.titleEn) {
      document.title = (l === "es" ? d.dataset.titleEs : d.dataset.titleEn) + " | ASAP Personnel";
    }
    document.dispatchEvent(new CustomEvent("langchange", { detail: l }));
  }
  document.querySelectorAll("[data-toggle-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(d.dataset.lang === "es" ? "en" : "es"); });
  });
  setLang(d.dataset.lang || "en");

  /* ---- menu ---- */
  var mb = document.querySelector(".menu-btn"), nav = document.getElementById("site-nav");
  if (mb && nav) {
    mb.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      mb.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { nav.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); mb.focus(); }
    });
  }

  /* ---- reduced motion can change live ---- */
  var mq = matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener && mq.addEventListener("change", function () { location.reload(); });

  /* ---- video pause controls (any loop > 5s has one) ---- */
  var paused = false;
  function allVideos() { return document.querySelectorAll("video"); }
  function applyPause() {
    document.querySelectorAll(".js-pause").forEach(function (b) {
      b.setAttribute("aria-pressed", paused ? "true" : "false");
      b.innerHTML = paused ? '<span lang="en">Play video</span><span lang="es">Reproducir video</span>' : '<span lang="en">Pause video</span><span lang="es">Pausar video</span>';
    });
    if (paused) allVideos().forEach(function (v) { v.pause(); });
    document.dispatchEvent(new CustomEvent("videopause", { detail: paused }));
  }
  window.ASAP = { isPaused: function () { return paused; } };
  document.querySelectorAll(".js-pause").forEach(function (b) {
    b.addEventListener("click", function () { paused = !paused; applyPause(); });
  });

  /* role-menu loops play only in view, only with motion allowed */
  var motion = d.classList.contains("js-motion");
  var roleVids = document.querySelectorAll("[data-role-video]");
  if (motion && roleVids.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting && !paused) { v.preload = "auto"; var p = v.play(); p && p.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.25 });
    roleVids.forEach(function (v) { io.observe(v); });
    document.addEventListener("videopause", function (e) {
      if (!e.detail) roleVids.forEach(function (v) {
        var r = v.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) { var p = v.play(); p && p.catch(function () {}); }
      });
    });
  }

  /* ---- marquee pause ---- */
  document.querySelectorAll("[data-marquee]").forEach(function (m) {
    var b = m.querySelector(".marquee-btn");
    if (!b) return;
    b.addEventListener("click", function () {
      var p = m.dataset.paused !== "true";
      m.dataset.paused = p ? "true" : "false";
      b.setAttribute("aria-pressed", p ? "true" : "false");
      b.innerHTML = p ? '<span lang="en">Play</span><span lang="es">Reanudar</span>' : '<span lang="en">Pause</span><span lang="es">Pausar</span>';
    });
  });

  /* ---- jobs filter ---- */
  document.querySelectorAll("[data-jobs]").forEach(function (box) {
    var role = "all", area = "all", areaName = "", phone = "";
    var jobs = box.querySelectorAll(".job");
    var count = box.querySelector("[data-job-count]");
    function render() {
      var n = 0;
      jobs.forEach(function (j) {
        var show = role === "all" || j.dataset.role === role;
        j.hidden = !show; if (show) n++;
        var a = j.querySelector(".job-area");
        if (a) a.innerHTML = area === "all"
          ? '<span lang="en">Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands and Atlanta</span><span lang="es">Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands y Atlanta</span>'
          : '<span lang="en">' + areaName + ' area. Office: <a href="tel:+1' + phone.replace(/-/g, "") + '">' + phone + '</a></span><span lang="es">Área de ' + areaName + '. Oficina: <a href="tel:+1' + phone.replace(/-/g, "") + '">' + phone + '</a></span>';
      });
      if (count) count.innerHTML = '<span lang="en">Showing ' + n + (n === 1 ? " role" : " roles") + (area === "all" ? "" : " in " + areaName) + '</span><span lang="es">Mostrando ' + n + (n === 1 ? " puesto" : " puestos") + (area === "all" ? "" : " en " + areaName) + "</span>";
    }
    box.querySelectorAll("[data-role]").forEach(function (c) {
      if (!c.classList.contains("chip")) return;
      c.addEventListener("click", function () {
        role = c.dataset.role;
        box.querySelectorAll(".chip[data-role]").forEach(function (o) { o.setAttribute("aria-pressed", o === c ? "true" : "false"); });
        render();
      });
    });
    box.querySelectorAll(".chip[data-area]").forEach(function (c) {
      c.addEventListener("click", function () {
        area = c.dataset.area; areaName = c.dataset.areaName || ""; phone = c.dataset.phone || "";
        box.querySelectorAll(".chip[data-area]").forEach(function (o) { o.setAttribute("aria-pressed", o === c ? "true" : "false"); });
        render();
      });
    });
    render();
  });

  /* ---- demo forms: never submit anywhere ---- */
  document.querySelectorAll("[data-demo-form]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var err = f.querySelector("[data-form-error]"), done = f.querySelector("[data-done]");
      var bad = Array.prototype.filter.call(f.querySelectorAll("[required]"), function (i) { return !i.value.trim(); });
      f.querySelectorAll("[required]").forEach(function (i) { i.setAttribute("aria-invalid", bad.indexOf(i) > -1 ? "true" : "false"); });
      if (bad.length) { if (err) err.hidden = false; bad[0].focus(); return; }
      if (err) err.hidden = true;
      if (done) { done.hidden = false; done.focus(); }
    });
  });
})();
