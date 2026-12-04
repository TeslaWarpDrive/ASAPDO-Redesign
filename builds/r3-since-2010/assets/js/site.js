/* ASAP Personnel: Since 2010. No dependencies. */
(function(){
  'use strict';
  var doc=document, root=doc.documentElement;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(/[?&]motion=reduce/.test(location.search)){ reduce={matches:true}; root.classList.add('rm'); }
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v));};

  /* ---------- language (EN / ES) with a short crossfade ---------- */
  var KEY='asap-lang';
  function swapText(lang){
    /* only the active language is exposed: inactive copy carries the hidden attribute */
    doc.querySelectorAll('[data-l]').forEach(function(el){ el.hidden = el.getAttribute('data-l')!==lang; });
  }
  function swapAttrs(lang){
    ['alt','aria-label','placeholder','title'].forEach(function(a){
      doc.querySelectorAll('[data-es-'+a+']').forEach(function(el){
        if(!el.hasAttribute('data-en-'+a)) el.setAttribute('data-en-'+a, el.getAttribute(a)||'');
        el.setAttribute(a, lang==='es'?el.getAttribute('data-es-'+a):el.getAttribute('data-en-'+a));
      });
    });
    doc.querySelectorAll('.lang').forEach(function(b){
      b.textContent = lang==='es' ? 'EN' : 'ES';
      b.setAttribute('aria-label', lang==='es' ? 'View this page in English' : 'Ver esta página en español');
      b.setAttribute('lang', lang==='es' ? 'en' : 'es');
    });
    doc.querySelectorAll('option[data-es]').forEach(function(o){
      if(!o.hasAttribute('data-en')) o.setAttribute('data-en', o.textContent);
      o.textContent = lang==='es' ? o.getAttribute('data-es') : o.getAttribute('data-en');
    });
  }
  function setLang(lang, animate){
    var apply=function(){ root.setAttribute('lang', lang); swapText(lang); swapAttrs(lang); try{localStorage.setItem(KEY,lang);}catch(e){} window.dispatchEvent(new Event('resize')); };
    if(!animate || reduce.matches){ apply(); return; }
    doc.body.classList.add('lang-swap');
    setTimeout(function(){ apply(); requestAnimationFrame(function(){ doc.body.classList.remove('lang-swap'); }); }, 280);
  }
  var saved='en'; try{ saved=localStorage.getItem(KEY)||'en'; }catch(e){}
  if(saved==='es') setLang('es', false); else { swapText('en'); swapAttrs('en'); }
  doc.querySelectorAll('.lang').forEach(function(b){
    b.addEventListener('click', function(){ setLang(root.getAttribute('lang')==='es'?'en':'es', true); });
  });

  /* ---------- menu ---------- */
  var menuBtn=doc.querySelector('.menu-btn'), nav=doc.getElementById('site-nav');
  if(menuBtn && nav){
    menuBtn.addEventListener('click', function(){
      var open=menuBtn.getAttribute('aria-expanded')==='true';
      menuBtn.setAttribute('aria-expanded', String(!open)); nav.classList.toggle('is-open', !open);
    });
    doc.addEventListener('keydown', function(e){ if(e.key==='Escape' && nav.classList.contains('is-open')){ nav.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded','false'); menuBtn.focus(); } });
  }

  /* ---------- header condense + phone action bar ---------- */
  var header=doc.querySelector('.site-header'), bar=doc.querySelector('.actionbar');
  function onScrollChrome(){
    var y=window.scrollY;
    if(header) header.classList.toggle('is-condensed', y>40);
    if(bar) bar.classList.toggle('is-shown', y>520);
  }

  /* ---------- reveals (trust seals draw, founder curtain, quote lines) ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){ var t=en.target;
      if(t.classList.contains('trust')) t.classList.add('is-drawn');
      if(t.classList.contains('curtain')) t.classList.add('is-open');
      if(t.classList.contains('reveal-lines')) t.classList.add('is-in');
      io.unobserve(t);
    }});
  }, {threshold:0.25}) : null;
  doc.querySelectorAll('.trust, .curtain, .reveal-lines').forEach(function(el){
    if(io && !reduce.matches) io.observe(el); else el.classList.add('is-drawn','is-open','is-in');
  });
  doc.querySelectorAll('.reveal-lines .ln').forEach(function(el,i){ el.style.transitionDelay=(i%6)*0.12+'s'; });

  /* ---------- hero print frame drift + rings growth (scroll-linked, small) ---------- */
  var prints=[].slice.call(doc.querySelectorAll('.print')), rings=[].slice.call(doc.querySelectorAll('.rings.grow'));
  function onScrollDepth(){
    var vh=window.innerHeight;
    prints.forEach(function(p){ var r=p.getBoundingClientRect(); var k=clamp((r.top+r.height/2-vh/2)/vh,-1,1);
      p.style.setProperty('--dx', (k*10).toFixed(1)+'px'); p.style.setProperty('--dy', (k*-14).toFixed(1)+'px'); });
    rings.forEach(function(f){ var r=f.getBoundingClientRect(); var k=clamp((vh-r.top)/(vh*0.9+r.height*0.4),0,1);
      f.style.setProperty('--r', (k*130).toFixed(1)); });
  }

  /* ---------- jobs filter with FLIP ---------- */
  doc.querySelectorAll('[data-jobs]').forEach(function(box){
    var list=box.querySelector('.job-list'), items=[].slice.call(list.children), empty=box.querySelector('.jobs-empty');
    var state={role:'all', area:'all'};
    function apply(){
      var first=new Map(); items.forEach(function(li){ if(!li.hidden) first.set(li, li.getBoundingClientRect().top); });
      var shown=0;
      items.forEach(function(li){
        var ok=(state.role==='all'||li.dataset.group===state.role);
        li.hidden=!ok; if(ok) shown++;
        li.querySelectorAll('[data-area]').forEach(function(s){ s.hidden = !(state.area==='all' ? s.dataset.area==='all' : s.dataset.area===state.area); });
      });
      if(empty) empty.hidden = shown>0;
      if(reduce.matches) return;
      items.forEach(function(li){ if(li.hidden) return; var f=first.get(li); var l=li.getBoundingClientRect().top;
        if(f===undefined){ li.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.22,.61,.36,1)'}); }
        else if(Math.abs(f-l)>1){ li.animate([{transform:'translateY('+(f-l)+'px)'},{transform:'none'}],{duration:520,easing:'cubic-bezier(.22,.61,.36,1)'}); }
      });
    }
    box.querySelectorAll('.chip').forEach(function(c){
      c.addEventListener('click', function(){
        var k=c.dataset.key; state[k]=c.dataset.val;
        box.querySelectorAll('.chip[data-key="'+k+'"]').forEach(function(o){ o.setAttribute('aria-pressed', String(o===c)); });
        apply();
      });
    });
  });

  /* ---------- forms: front end only ---------- */
  doc.querySelectorAll('form[data-demo]').forEach(function(f){
    f.addEventListener('submit', function(e){
      e.preventDefault();
      if(!f.checkValidity()){ f.reportValidity(); return; }
      var done=doc.getElementById(f.dataset.demo);
      f.hidden=true; if(done){ done.hidden=false; done.setAttribute('tabindex','-1'); done.focus(); }
    });
  });

  /* ---------- signature: the record ---------- */
  var rec=doc.querySelector('.record');
  var R=null;
  function setupRecord(){
    if(!rec) return;
    var live=!reduce.matches;
    rec.classList.toggle('is-live', live);
    var scroller=rec.querySelector('.rec-scroll'), list=rec.querySelector('.rec-list');
    var panels=[].slice.call(list.children), ticks=[].slice.call(rec.querySelectorAll('.rec-ticks button'));
    if(!live){ scroller.style.height=''; list.style.transform=''; panels.forEach(function(p){ p.removeAttribute('style'); }); R=null; return; }
    var n=panels.length, vh=window.innerHeight, per=Math.round(vh*(window.innerWidth<861?0.75:0.9));
    scroller.style.height=(vh+per*(n-1))+'px';
    R={scroller:scroller,list:list,panels:panels,ticks:ticks,n:n,per:per,vh:vh,last:-1};
    ticks.forEach(function(t,i){ t.onclick=function(){ goTo(i,true); }; });
    tickRecord();
  }
  function goTo(i,smooth){
    if(!R) return;
    var top=R.scroller.getBoundingClientRect().top+window.scrollY;
    window.scrollTo({top:top+i*R.per+1, behavior:(smooth&&!reduce.matches)?'smooth':'auto'});
  }
  function settle(x){ /* hold each stop briefly so panels rest, then glide */
    var i=Math.floor(x), f=x-i, a=0.14, b=0.86;
    var t=f<=a?0:f>=b?1:(f-a)/(b-a); t=t*t*(3-2*t);
    return i+t;
  }
  function tickRecord(){
    if(!R) return;
    var top=R.scroller.getBoundingClientRect().top, span=R.per*(R.n-1);
    var p=clamp(-top/span,0,1), x=settle(p*(R.n-1));
    var w=R.panels[0].offsetWidth;
    R.list.style.transform='translate3d('+(-x*w).toFixed(1)+'px,0,0)';
    rec.style.setProperty('--p', p.toFixed(4));
    R.panels.forEach(function(el,i){
      var d=clamp(i-x,-1.2,1.2), a=Math.abs(d), s=el.style;
      s.setProperty('--mx',(d*w*0.16).toFixed(1)+'px'); s.setProperty('--ms',(1-a*0.05).toFixed(3)); s.setProperty('--mo',clamp(1-a*0.55,0,1).toFixed(3));
      s.setProperty('--yx',(d*w*0.34).toFixed(1)+'px'); s.setProperty('--yo',clamp(1-a*1.1,0,1).toFixed(3));
      s.setProperty('--cy',(a*36).toFixed(1)+'px'); s.setProperty('--co',clamp(1-a*1.7,0,1).toFixed(3));
      if(el.classList.contains('rec--doors')){ var o=clamp(a*1.4,0,1);
        s.setProperty('--da',(o*26).toFixed(2)+'%'); s.setProperty('--db',(o*-26).toFixed(2)+'%'); s.setProperty('--dc',clamp(1-a*2.6,0,1).toFixed(3)); }
    });
    var cur=Math.round(x);
    if(cur!==R.last){ R.last=cur; R.ticks.forEach(function(t,i){ t.setAttribute('aria-current', String(i===cur)); });
    }
  }
  if(rec){
    /* keyboard: focusing anything inside a panel brings that panel into view; Tab continues normally (no trap) */
    rec.addEventListener('focusin', function(e){
      if(!R) return; var li=e.target.closest('.rec'); if(!li) return;
      var i=R.panels.indexOf(li); if(i>-1 && i!==R.last){ goTo(i,false); }
    });
    setupRecord();
    reduce.addEventListener && reduce.addEventListener('change', setupRecord);
  }

  /* ---------- credentials seal: five marks spin in and lock into one ring ---------- */
  var cr=doc.querySelector('.creds'), C=null;
  function setupCreds(){
    if(!cr) return;
    var live=!reduce.matches && window.CSS && CSS.supports('transform','translate(calc(cos(10deg) * 1px))');
    cr.classList.toggle('is-live', !!live);
    var sc=cr.querySelector('.creds-scroll'), slots=[].slice.call(cr.querySelectorAll('.slot')), lis=[].slice.call(cr.querySelectorAll('.creds-legend li'));
    if(!live){ sc.style.height=''; slots.forEach(function(e){ e.removeAttribute('style'); }); lis.forEach(function(l){ l.classList.add('is-lit'); }); cr.style.removeProperty('--draw'); C=null; return; }
    sc.style.height=Math.round(window.innerHeight*2.6)+'px';
    C={sc:sc,slots:slots,lis:lis,art:cr.querySelector('.seal-art')};
    tickCreds();
  }
  function tickCreds(){
    if(!C) return;
    var r=C.sc.getBoundingClientRect(), span=C.sc.offsetHeight-window.innerHeight;
    var p=clamp(-r.top/span,0,1);
    C.art.style.setProperty('--draw', (1-clamp(p*1.3,0,1)).toFixed(3));
    C.art.style.setProperty('--tr', ((1-p)*-40).toFixed(1)+'deg');
    C.slots.forEach(function(el,i){
      var t=clamp((p-0.06-i*0.15)/0.24,0,1), e=1-Math.pow(1-t,3), st=el.style;
      st.setProperty('--spin', ((1-e)*-150).toFixed(1)+'deg');
      st.setProperty('--rm', (1+(1-e)*0.75).toFixed(3));
      st.setProperty('--o', clamp(t*1.6,0,1).toFixed(3));
      st.setProperty('--rot', ((1-e)*-120).toFixed(1)+'deg');
      C.lis[i].classList.toggle('is-lit', t>=0.98);
    });
  }
  if(cr){
    cr.addEventListener('focusin', function(){ if(!C) return; var r=C.sc.getBoundingClientRect(); var end=r.top+window.scrollY+C.sc.offsetHeight-window.innerHeight-2; if(window.scrollY<end-4) window.scrollTo({top:end,behavior:'auto'}); });
    setupCreds();
    reduce.addEventListener && reduce.addEventListener('change', setupCreds);
  }

  /* ---------- the reel: film strip scrubbed by scroll, footage plays only in the gate ---------- */
  var rl=doc.querySelector('.reel'), RL=null;
  function setupReel(){
    if(!rl) return;
    var live=!reduce.matches;
    rl.classList.toggle('is-live', live);
    var sc=rl.querySelector('.reel-scroll'), tr=rl.querySelector('.reel-track'), frs=[].slice.call(rl.querySelectorAll('.fr'));
    if(!live){ sc.style.height=''; tr.style.transform=''; frs.forEach(function(f){ f.style.removeProperty('--dim'); var v=f.querySelector('video'); if(v){ v.pause(); v.classList.remove('is-on'); } }); RL=null; return; }
    var n=frs.length;
    sc.style.height=Math.round(window.innerHeight*(1+(n-1)*0.62))+'px';
    var pitch=frs[0].offsetWidth, pic=frs[0].querySelector('.fr-pic').offsetWidth;
    rl.querySelector('.reel-gate').style.setProperty('--gw', pic+'px');
    RL={sc:sc,tr:tr,frs:frs,n:n,pitch:pitch,off:(rl.querySelector('.reel-window').clientWidth-pitch)/2,active:-1,small:window.innerWidth<700};
    tickReel();
  }
  function land(p){ /* steady travel, then the strip slows and lands on the seal */
    var k=0.8, a=0.86; if(p<k) return p/k*a; var u=(p-k)/(1-k); return a+(1-a)*(1-(1-u)*(1-u));
  }
  function tickReel(){
    if(!RL) return;
    var r=RL.sc.getBoundingClientRect(), span=RL.sc.offsetHeight-window.innerHeight;
    var p=clamp(-r.top/span,0,1), pos=land(p)*(RL.n-1);
    RL.tr.style.transform='translate3d('+(RL.off-pos*RL.pitch).toFixed(1)+'px,0,0)';
    var near=r.top<window.innerHeight*2 && r.bottom>-window.innerHeight, act=-1;
    if(near && !RL.warm){ RL.warm=true; RL.frs.forEach(function(f){ var im=f.querySelector('img'); if(im) im.loading='eager'; }); }
    RL.frs.forEach(function(f,i){
      var d=Math.abs(i-pos);
      f.style.setProperty('--dim', (Math.min(d*0.85,1)*0.62).toFixed(3));
      var v=f.querySelector('video'); if(!v) return;
      if(near && d<1.6 && !v.getAttribute('src')){ v.src=RL.small?v.getAttribute('data-src-sm'):v.getAttribute('data-src'); }
      if(near && d<0.42) act=i;
    });
    if(act!==RL.active){
      RL.frs.forEach(function(f,i){ var v=f.querySelector('video'); if(!v) return;
        if(i===act){ var pr=v.play(); if(pr&&pr.catch) pr.catch(function(){}); v.classList.add('is-on'); }
        else { v.pause(); v.classList.remove('is-on'); } });
      RL.active=act;
    }
  }
  if(rl){ setupReel(); reduce.addEventListener && reduce.addEventListener('change', setupReel); }

  /* timeline photos past the first stop load as the timeline approaches */
  (function(){
    var imgs=[].slice.call(doc.querySelectorAll('img[data-defer]')); if(!imgs.length) return;
    var go=function(){ imgs.forEach(function(im){ if(im.dataset.srcset){ im.srcset=im.dataset.srcset; } im.src=im.dataset.src; im.removeAttribute('data-defer'); }); imgs=[]; };
    var rec=doc.querySelector('.record');
    if(!('IntersectionObserver' in window) || !rec){ go(); return; }
    /* after first paint: once the page has loaded and gone idle, or sooner if the timeline is close */
    var io=new IntersectionObserver(function(es){ if(es.some(function(e){return e.isIntersecting;})){ io.disconnect(); go(); } },{rootMargin:'0px 0px 40% 0px'});
    var arm=function(){ setTimeout(function(){ io.observe(rec); (window.requestIdleCallback||function(f){setTimeout(f,1200);})(function(){ io.disconnect(); go(); },{timeout:2500}); }, 600); };
    if(doc.readyState==='complete') arm(); else window.addEventListener('load', arm);
  })();

  var raf=0;
  function onScroll(){ if(raf) return; raf=requestAnimationFrame(function(){ raf=0; onScrollChrome(); if(!reduce.matches){ onScrollDepth(); tickRecord(); tickCreds(); tickReel(); } }); }
  window.addEventListener('scroll', onScroll, {passive:true});
  var rt, lastW=window.innerWidth, lastH=window.innerHeight;
  window.addEventListener('resize', function(){ clearTimeout(rt); rt=setTimeout(function(){
    var w=window.innerWidth, h=window.innerHeight;
    if(w!==lastW || Math.abs(h-lastH)>140 || !R){ lastW=w; lastH=h; setupRecord(); setupCreds(); setupReel(); }
    onScroll(); },120); });
  onScroll();
})();
