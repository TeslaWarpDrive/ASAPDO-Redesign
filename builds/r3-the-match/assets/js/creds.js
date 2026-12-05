/* "The credentials behind the name": four credentials slide in from both sides and lock along the brass seam,
   the legend lights in step. Pure function of scroll, so it runs backward; reduced motion / no JS = finished state. */
(function(){
  var sec=document.querySelector('[data-creds]');if(!sec)return;
  var root=document.documentElement;
  var RMQ=window.matchMedia('(prefers-reduced-motion: reduce)');
  function reduced(){return RMQ.matches||root.classList.contains('rm')}
  var track=sec.querySelector('.creds-track'),stage=sec.querySelector('.creds-stage');
  var rows=[].slice.call(sec.querySelectorAll('.cred')),legs=[].slice.call(sec.querySelectorAll('.creds-legend li'));
  var seam=sec.querySelector('.creds-seam'),medal=sec.querySelector('.creds-medal');
  var live=false;
  function cl(x){return x<0?0:x>1?1:x}function sm(x){x=cl(x);return x*x*(3-2*x)}
  function measure(){var h=document.querySelector('.site-header');var top=h?h.getBoundingClientRect().height:0;
    sec.style.setProperty('--stage-top',Math.round(top)+'px');if(!phone())sec.style.setProperty('--creds-h',Math.round(window.innerHeight*2.6+stage.offsetHeight)+'px')}
  function progress(){var r=track.getBoundingClientRect();var top=parseFloat(getComputedStyle(sec).getPropertyValue('--stage-top'))||0;
    var span=r.height-stage.offsetHeight;return span>0?cl((top-r.top)/span):0}
  function phone(){return window.innerWidth<=560}
  /* phones: nothing pins; each pair locks as it rises through the viewport (still scroll-bound, still reversible) */
  function kFor(i,p){if(!phone())return sm((p-0.1-i*0.2)/0.17);var vh=window.innerHeight,t=rows[i].getBoundingClientRect().top;return sm((vh*0.95-t)/(vh*0.3))}
  function paint(p){
    var dist=phone()?36:70;
    if(phone()){var sr=seam.parentNode.getBoundingClientRect();p=cl((window.innerHeight*0.9-sr.top)/(window.innerHeight*0.6))}
    seam.style.transform='scaleY('+(0.04+0.96*sm(p/0.12)).toFixed(3)+')';
    
    rows.forEach(function(r,i){
      var k=kFor(i,p);
      var pl=r._p||(r._p=r.querySelector('.cred-plate')),tx=r._t||(r._t=r.querySelector('.cred-text')),lk=r._l||(r._l=r.querySelector('.cred-lock'));
      /* copy is revealed outward from the seam (clip, not fade), so text always keeps full contrast */
      var cut=((1-k)*94).toFixed(1);
      pl.style.transform='translateX('+(-(1-k)*dist*0.5)+'px)';tx.style.transform='translateX('+((1-k)*dist*0.5)+'px)';
      pl.style.opacity=(0.08+0.92*k).toFixed(3);tx.style.clipPath='inset(0 '+cut+'% 0 0)'; /* marks fade whole, never cropped */
      var locked=k>0.98;lk.style.opacity=locked?'1':'0';lk.style.transform='scale('+(locked?1:0.6)+')';
      if(legs[i]){legs[i].classList.toggle('done',locked);legs[i].classList.toggle('on',k>0.02&&(i===rows.length-1||kFor(i+1,p)<0.02))}
    });
  }
  function onScroll(){if(live)paint(progress())}
  function enable(){
    if(reduced()){live=false;sec.classList.remove('is-live');[seam,medal].concat([].slice.call(sec.querySelectorAll('.cred-plate,.cred-text,.cred-lock'))).forEach(function(e){e.removeAttribute('style')});legs.forEach(function(l){l.classList.add('done')});return}
    live=true;sec.classList.add('is-live');measure();paint(progress());
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',function(){if(live){measure();paint(progress())}});
  if(RMQ.addEventListener)RMQ.addEventListener('change',enable);
  /* keyboard focus on the BBB link brings its row fully into place */
  sec.addEventListener('focusin',function(){if(live)rows.forEach(function(r){[r._p,r._t].forEach(function(e){if(e){e.style.transform='none';e.style.clipPath='none';e.style.opacity='1'}})})});
  enable();
})();
