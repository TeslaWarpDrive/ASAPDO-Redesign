/* The Match — shared behaviour: language, header, menu, trust row settle, jobs pairing, area/branch pairing, demo forms */
(function(){
  var root=document.documentElement;
  var RMQ=window.matchMedia('(prefers-reduced-motion: reduce)');var RM={get matches(){return RMQ.matches||root.classList.contains('rm')}};
  var params=new URLSearchParams(location.search);

  /* ---------- EN / ES ---------- */
  var LNODES=[].map.call(document.querySelectorAll('.en,.es'),function(el){var ph=document.createComment(el.classList.contains('es')?'es':'en');el.parentNode.insertBefore(ph,el);return{el:el,ph:ph}});
  function langAll(scope,sel){return LNODES.filter(function(n){return n.el.matches(sel)&&scope.contains(n.ph)}).map(function(n){return n.el})}
  window.ASAPLang={all:langAll};
  function langEl(scope,cls){for(var i=0;i<LNODES.length;i++){var n=LNODES[i];if(n.el.classList.contains(cls)&&scope.contains(n.ph))return n.el}return null}
  function applyLang(lang){
    root.setAttribute('data-lang',lang);root.lang=lang==='es'?'es':'en';
    /* expose only the active language: the inactive copy is taken out of the DOM (a comment keeps its place),
       so headings, links and buttons carry a single-language accessible name in every tool */
    LNODES.forEach(function(n){var on=n.el.classList.contains(lang);n.el.hidden=!on;
      if(on&&!n.el.isConnected)n.ph.parentNode.insertBefore(n.el,n.ph.nextSibling);
      else if(!on&&n.el.isConnected)n.el.remove()});
    document.querySelectorAll('[data-es]').forEach(function(el){
      if(!el.hasAttribute('data-en'))el.setAttribute('data-en',el.textContent);
      el.textContent=lang==='es'?el.getAttribute('data-es'):el.getAttribute('data-en');
    });
    ['placeholder','aria-label','title','alt','content','label'].forEach(function(a){
      document.querySelectorAll('[data-es-'+a+']').forEach(function(el){
        if(!el.hasAttribute('data-en-'+a))el.setAttribute('data-en-'+a,el.getAttribute(a)||'');
        el.setAttribute(a,lang==='es'?el.getAttribute('data-es-'+a):el.getAttribute('data-en-'+a));
      });
    });
    document.querySelectorAll('.lang-btn').forEach(function(b){b.setAttribute('aria-label',lang==='es'?'EN, English':'ES, Español');b.setAttribute('lang',lang==='es'?'en':'es')});
    document.dispatchEvent(new CustomEvent('langchange',{detail:lang}));
  }
  var saved=null;try{saved=localStorage.getItem('asap-lang')}catch(e){}
  var startLang=params.get('lang')||saved||'en';
  applyLang(startLang==='es'?'es':'en');
  document.querySelectorAll('.lang-btn').forEach(function(btn){
    btn.addEventListener('click',function(){
      var next=root.getAttribute('data-lang')==='es'?'en':'es';
      try{localStorage.setItem('asap-lang',next)}catch(e){}
      if(RM.matches){applyLang(next);return}
      root.classList.add('lang-swap');
      setTimeout(function(){applyLang(next);requestAnimationFrame(function(){root.classList.remove('lang-swap')})},280);
    });
  });

  /* ---------- header ---------- */
  var hdr=document.querySelector('.site-header');
  function onScroll(){if(hdr)hdr.classList.toggle('is-scrolled',window.scrollY>24)}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  var mb=document.querySelector('.menu-btn'),mn=document.getElementById('mobile-nav');
  if(mb&&mn){mb.addEventListener('click',function(){var open=mn.hasAttribute('hidden');if(open){mn.removeAttribute('hidden')}else{mn.setAttribute('hidden','')}mb.setAttribute('aria-expanded',open?'true':'false')})}

  /* ---------- trust row settles onto the seam ---------- */
  document.querySelectorAll('[data-settle]').forEach(function(el){
    if(RM.matches||!('IntersectionObserver' in window))return;
    el.classList.add('trust--settle');
    var settleObs=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){el.classList.add('is-in');settleObs.disconnect()}})},{threshold:.35});
    settleObs.observe(el);
  });

  /* ---------- jobs: chips pair with listings (FLIP) ---------- */
  document.querySelectorAll('[data-jobs]').forEach(function(box){
    var list=box.querySelector('.job-list');var items=[].slice.call(list.children);
    items.forEach(function(li,i){li.dataset.i=i});
    var status=box.querySelector('.jobs-status');
    var state={role:'all',area:'all'};
    var pr=params.get('role');if(pr&&box.querySelector('[data-role="'+pr+'"]'))state.role=pr;
    var pa=params.get('area');if(pa&&box.querySelector('[data-area="'+pa+'"]'))state.area=pa;
    function label(btn){var l=root.getAttribute('data-lang');var s=btn.querySelector('.'+l);return (s||btn).textContent.trim()}
    function render(animate){
      box.querySelectorAll('[data-role]').forEach(function(b){if(b.tagName==='BUTTON')b.setAttribute('aria-pressed',b.dataset.role===state.role?'true':'false')});
      box.querySelectorAll('[data-area]').forEach(function(b){if(b.tagName==='BUTTON')b.setAttribute('aria-pressed',b.dataset.area===state.area?'true':'false')});
      var first={};if(animate)items.forEach(function(li){first[li.dataset.i]=li.getBoundingClientRect().top});
      var hits=0;
      var ordered=items.slice().sort(function(a,b){
        var ma=state.role==='all'||a.dataset.jobRole===state.role,mb2=state.role==='all'||b.dataset.jobRole===state.role;
        if(ma!==mb2)return ma?-1:1;return a.dataset.i-b.dataset.i});
      ordered.forEach(function(li){
        var m=state.role==='all'||li.dataset.jobRole===state.role;if(m)hits++;
        li.classList.toggle('is-paired',state.role!=='all'&&m);
        li.classList.toggle('is-dim',state.role!=='all'&&!m);
        list.appendChild(li);
        var areaSpan=li.querySelectorAll('[data-area-text]');
        var areaBtn=box.querySelector('button[data-area="'+state.area+'"]');
        areaSpan.forEach(function(s){var lang=s.classList.contains('es')?'es':'en';var t='';
          if(state.area==='all'){t=lang==='es'?'en todas nuestras áreas':'across all our areas'}
          else{var x=areaBtn.querySelector('.'+lang);t=(lang==='es'?'cerca de ':'near ')+(x?x.textContent.trim():areaBtn.textContent.trim())}
          s.textContent=t});
      });
      if(animate&&!RM.matches){items.forEach(function(li){var d=first[li.dataset.i]-li.getBoundingClientRect().top;if(d){li.animate([{transform:'translateY('+d+'px)'},{transform:'none'}],{duration:520,easing:'cubic-bezier(.22,.7,.2,1)'})}})}
      if(status){var es=root.getAttribute('data-lang')==='es';
        var rb=box.querySelector('button[data-role="'+state.role+'"]'),ab=box.querySelector('button[data-area="'+state.area+'"]');
        var r=label(rb),a=label(ab);
        var n=items.length;status.textContent=state.role==='all'?(es?'Mostrando los '+n+' puestos que cubrimos, '+(state.area==='all'?'en todas las áreas.':'en '+a+'.'):'Showing all '+n+' roles we place, '+(state.area==='all'?'in every area.':'in '+a+'.'))
          :(es?r+' emparejado. Abajo, el enlace a las vacantes actuales'+(state.area==='all'?'.':' en '+a+'.'):r+' paired. Below is the link to current openings'+(state.area==='all'?'.':' in '+a+'.'));}
    }
    box.addEventListener('click',function(e){var b=e.target.closest('button[data-role],button[data-area]');if(!b)return;
      if(b.dataset.role)state.role=b.dataset.role;if(b.dataset.area)state.area=b.dataset.area;render(true)});
    document.addEventListener('langchange',function(){render(false)});
    render(false);
  });

  /* ---------- area pairs with its branch ---------- */
  function openNow(tz){try{var f=new Intl.DateTimeFormat('en-US',{timeZone:tz,weekday:'short',hour:'numeric',hour12:false});var parts=f.formatToParts(new Date());var wd=parts.find(function(p){return p.type==='weekday'}).value;var h=parseInt(parts.find(function(p){return p.type==='hour'}).value,10)%24;return ['Sat','Sun'].indexOf(wd)<0&&h>=8&&h<17}catch(e){return null}}
  document.querySelectorAll('.status[data-tz]').forEach(function(s){var o=openNow(s.dataset.tz);if(o===null){s.remove();return}s.classList.toggle('open',o);
    langEl(s,'en').textContent=o?'Open now, until 5:00 PM':'Closed now. Open Mon–Fri, 8:00 AM–5:00 PM';
    langEl(s,'es').textContent=o?'Abierto ahora, hasta las 5:00 PM':'Cerrado ahora. Abierto lun–vie, 8:00 AM–5:00 PM'});
  document.querySelectorAll('[data-areas]').forEach(function(box){
    var btns=box.querySelectorAll('.area-btn'),panels=box.querySelectorAll('[data-branch-panel]'),areaName=langAll(box,'[data-area-name]');
    function show(btn,animate){
      btns.forEach(function(b){b.setAttribute('aria-pressed',b===btn?'true':'false')});
      var key=btn.dataset.branch;var card=box.querySelector('.bp-branch');
      function swap(){panels.forEach(function(p){p.hidden=p.dataset.branchPanel!==key});
        areaName.forEach(function(n){var l=n.classList.contains('es')?'es':'en';var s=langEl(btn,l);n.textContent=(s||btn).textContent.trim()})}
      if(animate&&!RM.matches&&card){card.classList.add('is-swapping');setTimeout(function(){swap();card.classList.remove('is-swapping')},300)}else swap();
    }
    btns.forEach(function(b){b.addEventListener('click',function(){show(b,true)})});
    var pre=box.querySelector('.area-btn[aria-pressed="true"]')||btns[0];show(pre,false);
  });

  /* ---------- Round 5: AI steps join along the seam once on screen (finished state with reduced motion) ---------- */
  var aiSteps=document.querySelector('[data-ai]');
  if(aiSteps){if(RM.matches||!('IntersectionObserver' in window))aiSteps.classList.add('in');
    else{var aio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){aiSteps.classList.add('in');aio.disconnect()}})},{rootMargin:'0px 0px -10% 0px'});aio.observe(aiSteps)}}

  /* ---------- demo forms: never submit anywhere ---------- */
  document.querySelectorAll('form[data-demo-form]').forEach(function(f){
    var role=f.querySelector('#role'),ind=f.querySelector('#industry');var pr=params.get('role'),pi=params.get('industry'),ps=params.get('service');
    function syncInd(){if(!role||!ind)return;var o=role.options[role.selectedIndex];if(o&&o.dataset.ind)ind.value=o.dataset.ind}
    if(role&&pr){[].forEach.call(role.options,function(o){if(o.value===pr)role.value=pr});syncInd()}
    if(ind&&pi){[].forEach.call(ind.options,function(o){if(o.value===pi)ind.value=pi})}
    if(role)role.addEventListener('change',syncInd);
    if(ps){var sv=f.querySelector('input[name="service"][value="'+ps+'"]');if(sv)sv.checked=true}
    var sk=params.get('skills');if(sk){sk.split(',').forEach(function(s){var c=f.querySelector('input[name="skills"][value="'+s+'"]');if(c)c.checked=true})}
    f.addEventListener('submit',function(e){e.preventDefault();if(!f.reportValidity())return;
      var done=f.querySelector('.form-done');done.classList.add('is-shown');done.setAttribute('tabindex','-1');done.focus();});
  });
})();
