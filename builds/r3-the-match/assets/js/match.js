/* The Match — signature pinned pairing sequence. Pure function of scroll position, so it reverses exactly.
   Reduced motion / no JS: the section stays in its static finished state (all pairs placed, both doors). */
(function(){
  var sec=document.querySelector('[data-match]');if(!sec)return;
  var RMQ=window.matchMedia('(prefers-reduced-motion: reduce)');var RM={get matches(){return RMQ.matches||document.documentElement.classList.contains('rm')}};
  var track=sec.querySelector('.match-track'),stage=sec.querySelector('.match-stage');
  var layers=[].slice.call(sec.querySelectorAll('.live-layer[data-pair]'));
  var doorsLayer=sec.querySelector('.live-doors');
  var prog=[].slice.call(sec.querySelectorAll('.mp-item'));
  var N=layers.length,SEG=N+0.8;
  var cur=0,target=0,raf=0,live=false;
  function cl(x){return x<0?0:x>1?1:x}
  function sm(x){x=cl(x);return x*x*(3-2*x)}
  function isPhone(){return window.innerWidth<=700}
  function measure(){
    var hdr=document.querySelector('.site-header');var top=hdr?hdr.getBoundingClientRect().height:0;
    sec.style.setProperty('--stage-top',Math.round(top)+'px');
    var vh=window.innerHeight;sec.style.setProperty('--track-h',Math.round(vh*(N*1.05+0.9)+vh)+'px');
  }
  function readTarget(){
    var r=track.getBoundingClientRect();var st=stage.getBoundingClientRect().height;
    var top=parseFloat(getComputedStyle(sec).getPropertyValue('--stage-top'))||0;
    var span=r.height-st;target=span>0?cl((top-r.top)/span):0;
  }
  function paint(p){
    var x=p*SEG,phone=isPhone();
    var gap=phone?22:Math.min(80,window.innerWidth*0.06);
    layers.forEach(function(L,i){
      var t=x-i;var need=L._n||(L._n=L.querySelector('.need')),cand=L._c||(L._c=L.querySelector('.cand')),
          seam=L._s||(L._s=L.querySelector('.seam')),placed=L._p||(L._p=L.querySelector('.placed')),pair=L._r||(L._r=L.querySelector('.pair')),
          steps=L._st||(L._st=[].slice.call(L.querySelectorAll('.steps li')));
      var enter=i===0?1:sm(t/0.1);
      var exit=i<N-1?1-sm((t-0.9)/0.1):1;
      var split=0;if(i===N-1)split=sm((x-N)/0.45);
      var op=(t<-0.02||(i<N-1&&t>1.02))?0:Math.min(enter,exit)*(1-split);
      L.style.opacity=op.toFixed(3);L.style.visibility=op<0.01?'hidden':'visible';
      var tt=cl(t);
      var g=sm((tt-0.5)/0.25);var apart=(1-g)*gap+split*gap*1.6;
      var slide=(1-enter)*24;
      if(phone){need.style.transform='translateY('+(-apart-slide)+'px)';cand.style.transform='translateY('+(apart+slide)+'px)'}
      else{need.style.transform='translateX('+(-apart-slide)+'px)';cand.style.transform='translateX('+(apart+slide)+'px)'}
      seam.style.opacity=g.toFixed(3);seam.style.top=phone?(need.offsetHeight-1)+'px':'';
      seam.style.transform=phone?'scaleX('+(0.3+0.7*g)+')':'scaleY('+(0.3+0.7*g)+')';
      [0.18,0.3,0.42].forEach(function(th,k){if(steps[k])steps[k].classList.toggle('done',tt>=th)});
      var pl=sm((tt-0.78)/0.1)*(1-split);
      placed.style.opacity=pl.toFixed(3);placed.style.transform='translateY('+(-10*(1-pl))+'px)';
      pair.classList.toggle('is-placed',pl>0.02);
    });
    var d=sm((x-N-0.25)/0.45);
    doorsLayer.style.opacity=d.toFixed(3);doorsLayer.style.visibility=d<0.01?'hidden':'visible';
    doorsLayer.classList.toggle('is-active',d>0.5);
    var dr=doorsLayer._d||(doorsLayer._d=doorsLayer.querySelector('.doors'));
    if(dr){dr.style.gap=Math.round(d*14)+'px';dr.style.transform='scale('+(0.97+0.03*d)+')'}
    var idx=Math.min(N,Math.floor(x));
    prog.forEach(function(it,k){it.classList.toggle('on',k===idx);it.classList.toggle('done',k<idx)});
  }
  function loop(){
    var diff=target-cur;cur=Math.abs(diff)<0.0004?target:cur+diff*0.2;
    paint(cur);raf=Math.abs(target-cur)>0.0004?requestAnimationFrame(loop):0;
  }
  function onScroll(){if(!live)return;readTarget();cur=target;paint(cur)}
  function enable(){
    if(RM.matches){disable();return}
    live=true;sec.classList.add('is-live');measure();readTarget();cur=target;paint(cur);
  }
  function disable(){live=false;sec.classList.remove('is-live');
    layers.concat([doorsLayer]).forEach(function(L){L.removeAttribute('style')});}
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',function(){if(live){measure();readTarget();cur=target;paint(cur)}});
  if(RMQ.addEventListener)RMQ.addEventListener('change',enable);
  /* keyboard users who tab into the doors are taken to the end of the sequence */
  doorsLayer.addEventListener('focusin',function(){if(!live)return;if(!doorsLayer.classList.contains('is-active')){
    var r=track.getBoundingClientRect();var st=stage.getBoundingClientRect().height;var top=parseFloat(getComputedStyle(sec).getPropertyValue('--stage-top'))||0;
    window.scrollTo(0,window.scrollY+r.top-top+(r.height-st)*0.995);}});
  /* progress chips jump to a pair */
  prog.forEach(function(it,k){it.addEventListener('click',function(){if(!live)return;var r=track.getBoundingClientRect();var st=stage.getBoundingClientRect().height;var top=parseFloat(getComputedStyle(sec).getPropertyValue('--stage-top'))||0;
    var p=Math.min(1,(k+0.86)/SEG);window.scrollTo({top:window.scrollY+r.top-top+(r.height-st)*p,behavior:'smooth'})})});
  /* doors: role chosen (defaults to the last pair) */
  var picks=[].slice.call(sec.querySelectorAll('.role-pick'));
  function choose(btn){
    picks.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.key===btn.dataset.key?'true':'false')});
    sec.querySelectorAll('.door--staff').forEach(function(a){a.href=btn.dataset.staff});
    sec.querySelectorAll('.door--work').forEach(function(a){a.href=btn.dataset.work});
    (window.ASAPLang?window.ASAPLang.all(sec,'[data-door-role]'):[].slice.call(sec.querySelectorAll('[data-door-role]'))).forEach(function(s){var l=s.classList.contains('es')?'es':'en';s.textContent=btn.getAttribute('data-label-'+l)});
  }
  picks.forEach(function(b){b.addEventListener('click',function(){choose(b)})});
  enable();
})();
