/* Home: signature "video inside the slogan", manifesto fill, door zoom.
   Uses GSAP + ScrollTrigger (scrub), so every step runs forward and backward with scroll, touch or trackpad.
   With prefers-reduced-motion the page never gets .js-motion and this file does nothing: the finished state shows. */
(function () {
  var d = document.documentElement;
  if (!d.classList.contains("js-motion") || !window.gsap || !window.ScrollTrigger) {
    d.classList.remove("js-motion");
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  /* ================= signature ================= */
  var slogan = document.querySelector("[data-slogan]");
  var stage = slogan.querySelector(".slogan-stage");
  var words = Array.prototype.slice.call(slogan.querySelectorAll(".word"));
  var copy = slogan.querySelector(".slogan-copy");
  var fill = slogan.querySelector(".fill-layer");
  var fillVid = fill.querySelector("video");
  var vids = {};
  slogan.querySelectorAll("[data-clip-src]").forEach(function (v) { vids[v.dataset.clipSrc] = v; });
  vids.grounds = fillVid;
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var state = { mix: [0, 0, 0, 0] }; // 0 = solid white letters, 1 = footage inside letters

  // canvases: each word draws its own clip, masked by its own letters
  var items = words.map(function (w) {
    var c = w.querySelector("canvas");
    return { w: w, c: c, ctx: c.getContext("2d"), bl: w.querySelector(".bl"), txt: w.querySelector(".txt").textContent, v: vids[w.dataset.clip] };
  });
  function sizeCanvases() {
    // layout metrics (offset*), so a scale transform mid-scroll does not skew them
    items.forEach(function (it) {
      var c = it.c, txt = it.w.querySelector(".txt");
      it.cw = c.offsetWidth; it.ch = c.offsetHeight;
      c.width = Math.round(it.cw * DPR); c.height = Math.round(it.ch * DPR);
      var fs = parseFloat(getComputedStyle(it.w).fontSize);
      it.font = "400 " + fs + "px Anton, Impact, sans-serif";
      it.tx = txt.offsetLeft - c.offsetLeft;
      it.base = it.bl.offsetTop - c.offsetTop; // baseline inside the canvas
    });
  }
  function cover(ctx, v, w, h) {
    var vw = v.videoWidth || 16, vh = v.videoHeight || 9, s = Math.max(w / vw, h / vh);
    var dw = vw * s, dh = vh * s;
    ctx.drawImage(v, (w - dw) / 2, (h - dh) / 2, dw, dh);
  }
  function draw() {
    items.forEach(function (it, i) {
      var m = state.mix[i], ctx = it.ctx;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, it.cw, it.ch);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.font = it.font; ctx.textBaseline = "alphabetic";
      if (m < 1) { ctx.fillStyle = "#fff"; ctx.globalAlpha = 1 - m; ctx.fillText(it.txt, it.tx, it.base); }
      if (m > 0 && it.v && it.v.readyState >= 2) {
        // draw footage on a scratch layer, then keep it only inside the letters
        var s = it.scratch || (it.scratch = document.createElement("canvas"));
        if (s.width !== it.c.width || s.height !== it.c.height) { s.width = it.c.width; s.height = it.c.height; }
        var sc = s.getContext("2d");
        sc.setTransform(DPR, 0, 0, DPR, 0, 0);
        sc.globalCompositeOperation = "source-over";
        sc.clearRect(0, 0, it.cw, it.ch);
        cover(sc, it.v, it.cw, it.ch);
        sc.globalCompositeOperation = "destination-in";
        sc.font = it.font; sc.fillStyle = "#000";
        sc.fillText(it.txt, it.tx, it.base);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalAlpha = m;
        ctx.drawImage(s, 0, 0);
      }
    });
  }
  var raf = 0, live = false;
  function loop() { draw(); raf = live ? requestAnimationFrame(loop) : 0; }
  function setLive(on) {
    live = on;
    Object.keys(vids).forEach(function (k) {
      var v = vids[k];
      if (on && !(window.ASAP && ASAP.isPaused())) { v.preload = "auto"; var p = v.play(); p && p.catch(function () {}); }
      else if (!on && v !== fillVid) v.pause();
    });
    if (on && !raf) raf = requestAnimationFrame(loop);
    if (!on) draw();
  }
  document.addEventListener("videopause", function (e) {
    if (!e.detail && live) setLive(true);
  });

  function ready() {
    sizeCanvases();
    words.forEach(function (w) { w.querySelector(".txt").style.color = "transparent"; w.querySelector("canvas").style.opacity = 1; });
    draw();
    var now = words[3], type = slogan.querySelector(".slogan-type");
    // how big the slogan grows once the copy steps aside: fill most of the stage
    function grow() {
      var st = stage.getBoundingClientRect(), rr = type.getBoundingClientRect();
      var k0 = gsap.getProperty(type, "scale") || 1, y0 = gsap.getProperty(type, "y") || 0;
      var r = { left: rr.left, top: rr.top - y0, width: rr.width / k0, height: rr.height / k0 };
      var k = Math.min((st.height * 0.78) / r.height, (st.width * 0.92) / r.width, 1.9);
      k = Math.max(k, 1);
      var ty = (st.top + (st.height - r.height * k) / 2) - r.top;
      return { k: k, ty: ty, ox: r.left, oy: r.top };
    }
    var G = grow();
    function nowInset() {
      G = grow();
      var s = stage.getBoundingClientRect(), rn = now.getBoundingClientRect();
      var k0 = gsap.getProperty(type, "scale") || 1, y0 = gsap.getProperty(type, "y") || 0;
      var r = { left: G.ox + (rn.left - G.ox) / k0, top: G.oy + (rn.top - y0 - G.oy) / k0, width: rn.width / k0, height: rn.height / k0 };
      var L = G.ox + (r.left - G.ox) * G.k, T = G.oy + (r.top - G.oy) * G.k + G.ty;
      var R = L + r.width * G.k, B = T + r.height * G.k;
      return "inset(" + Math.max(0, T - s.top) + "px " + Math.max(0, s.right - R) + "px " + Math.max(0, s.bottom - B) + "px " + Math.max(0, L - s.left) + "px round 12px)";
    }
    var tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: slogan, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true,
        onToggle: function (self) { setLive(self.isActive && self.progress > 0.04); },
        onUpdate: function (self) { var want = self.progress > 0.04 && self.progress < 0.995; if (want !== live) setLive(want); },
        onRefresh: function () { sizeCanvases(); draw(); }
      }
    });
    // 1. copy steps aside, letters fill with footage, one word after another
    tl.to(copy, { autoAlpha: 0, y: -30, duration: 0.12 }, 0.04)
      .to(state.mix, { 0: 1, duration: 0.1 }, 0.06)
      .to(state.mix, { 1: 1, duration: 0.1 }, 0.1)
      .to(state.mix, { 2: 1, duration: 0.1 }, 0.14)
      .to(state.mix, { 3: 1, duration: 0.1 }, 0.18)
      .to(type, { scale: function () { return grow().k; }, y: function () { return grow().ty; }, duration: 0.2, transformOrigin: "0% 0%" }, 0.06)
    // 2. letters pull apart
      .to(words[0], { xPercent: -140, yPercent: -30, duration: 0.2 }, 0.32)
      .to(words[1], { xPercent: 120, yPercent: -40, duration: 0.2 }, 0.32)
      .to(words[2], { xPercent: -160, yPercent: 30, duration: 0.2 }, 0.34)
      .to(words, { autoAlpha: 0, duration: 0.06 }, 0.48)
    // 3. the NOW. footage fills the screen
      .set(fill, { autoAlpha: 1 }, 0.36)
      .fromTo(fill, { clipPath: nowInset }, { clipPath: "inset(0px 0px 0px 0px round 0px)", duration: 0.2, immediateRender: false }, 0.36)
      .from(fill.querySelector(".fill-cap"), { y: 40, autoAlpha: 0, duration: 0.08 }, 0.52)
    // 4. settle: the screen folds down into the role menu below
      .to(fill, { clipPath: "inset(0px 0px 100% 0px round 0px)", duration: 0.2, ease: "power1.in" }, 0.78);
    // keyboard: if a hidden control gets focus, scroll back to the top so it is visible
    copy.addEventListener("focusin", function () { if (tl.scrollTrigger.progress > 0.03) window.scrollTo({ top: 0 }); });
    addEventListener("resize", function () { sizeCanvases(); draw(); });
  }
  (document.fonts && document.fonts.load ? document.fonts.load('400 100px "Anton"') : Promise.resolve()).then(ready, ready);

  /* ================= manifesto fill ================= */
  document.querySelectorAll("[data-manifesto]").forEach(function (sec) {
    function build() {
      var ws = sec.querySelectorAll('p:not([style*="display: none"]) .w');
      var vis = Array.prototype.filter.call(sec.querySelectorAll(".w"), function (w) { return w.offsetParent !== null; });
      gsap.set(sec.querySelectorAll(".w"), { opacity: 0.36 });
      return gsap.to(vis, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: sec, start: "top 75%", end: "bottom 45%", scrub: true } });
    }
    var anim = build();
    document.addEventListener("langchange", function () { if (anim) { anim.scrollTrigger.kill(); anim.kill(); } anim = build(); });
  });

  /* ================= door zoom into the job board ================= */
  var door = document.querySelector("[data-door]");
  if (door) {
    var img = door.querySelector(".door-img"), label = door.querySelector(".door-label");
    gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: door, start: "top top+=76", end: "bottom bottom", scrub: 0.5 } })
      .to(label, { autoAlpha: 0, y: -30, duration: 0.2 }, 0.05)
      .to(door.querySelector(".dl"), { x: -150, duration: 0.45 }, 0.3)
      .to(door.querySelector(".dr"), { x: 150, duration: 0.45 }, 0.3)
      .to(img, { scale: 9, duration: 1, ease: "power2.in" }, 0)
      .to(door.querySelector(".door-white"), { opacity: 1, duration: 0.15 }, 0.85);
  }
})();
