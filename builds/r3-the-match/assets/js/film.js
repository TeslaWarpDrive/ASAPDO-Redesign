/* Split-screen film (Round 4: five industries, workplace matched to the person doing the work). Workplace side and people side are scrubbed by scroll (all-intra clips, so seeking is exact both ways),
   then the halves slide onto the brass seam and join as the Placed card locks. Pure function of scroll position.
   Reduced motion / no JS: the joined frame with stills. Clips load only when the section is near, and never on Save-Data. */
(function(){
  var sec=document.querySelector('[data-film]');if(!sec)return;
  var root=document.documentElement,RMQ=window.matchMedia('(prefers-reduced-motion: reduce)');
  function reduced(){return RMQ.matches||root.classList.contains('rm')}
  var track=sec.querySelector('.film-track'),stage=sec.querySelector('.film-stage'),frame=sec.querySelector('.film-frame'),seam=sec.querySelector('.film-seam');
  /* chapter cut times (seconds) come from data-cuts on each half, so other industries' footage can bring its own */
  var halves=[].slice.call(sec.querySelectorAll('.film-half')).map(function(h){return{el:h,side:h.dataset.side,cuts:(h.dataset.cuts||'0').split(',').map(Number),still:h.querySelector('.film-still'),vid:h.querySelector('.film-vid'),ch:[].slice.call(h.querySelectorAll('.film-ch li')),ready:false,dur:0}});
  /* the industry chip and ticks on the seam follow the workplace side's chapter */
  var indLi=[].slice.call(sec.querySelectorAll('.film-ind li')),ticks=[].slice.call(sec.querySelectorAll('.film-ticks i'));
  function mark(idx){indLi.forEach(function(li,i){li.classList.toggle('on',i===idx)});ticks.forEach(function(t,i){t.classList.toggle('on',i===idx)})}
  var live=false,loaded=false,ticking=false,phone=false;
  function cl(x){return x<0?0:x>1?1:x}function sm(x){x=cl(x);return x*x*(3-2*x)}
  function size(){return phone?'sm':'lg'}
  function measure(){phone=window.innerWidth<=760;var h=document.querySelector('.site-header');sec.style.setProperty('--stage-top',Math.round(h?h.getBoundingClientRect().height:0)+'px')}
  function progress(){var r=track.getBoundingClientRect(),top=parseFloat(sec.style.getPropertyValue('--stage-top'))||0,span=r.height-stage.offsetHeight;return span>0?cl((top-r.top)/span):0}
  function paint(){ticking=false;if(!live)return;var p=progress();
    var s=cl(p/0.72),c=sm((p-0.68)/0.17),k=sm((p-0.84)/0.09);
    var gap=(phone?frame.offsetHeight*0.07:Math.min(72,frame.offsetWidth*0.06))*(1-c);
    frame.style.setProperty('--gap',gap.toFixed(1)+'px');frame.style.setProperty('--rin',(22*(1-c)).toFixed(1)+'px');frame.style.setProperty('--pk',k.toFixed(3));
    seam.style.transform=phone?'scaleX('+(0.15+0.85*sm(p/0.25)).toFixed(3)+')':'scaleY('+(0.15+0.85*sm(p/0.25)).toFixed(3)+')';
    halves.forEach(function(h){
      var d=h.dur||7.75,tm=s*(d-0.06);
      if(h.ready&&Math.abs(h.vid.currentTime-tm)>0.03){try{h.vid.currentTime=tm}catch(e){}}
      var cut=h.cuts,idx=0;for(var i=0;i<cut.length;i++)if(tm>=cut[i])idx=i;
      h.ch.forEach(function(li,i){li.classList.toggle('on',i===idx)});
      if(h.side==='left')mark(idx);
    });
  }
  function req(){paint()}  /* painted synchronously: pure function of scroll, no rAF dependency */
  function load(){if(loaded)return;loaded=true;var sd=navigator.connection&&navigator.connection.saveData;if(sd)return;
    halves.forEach(function(h){
      fetch(h.vid.dataset.src+size()+'.mp4').then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){
        h.vid.addEventListener('loadeddata',function(){h.dur=h.vid.duration||7.2;h.ready=true;h.vid.classList.add('ready');paint()},{once:true});
        h.vid.src=URL.createObjectURL(b);h.vid.load();
      }).catch(function(){});
    });
  }
  function enable(){
    if(reduced()){live=false;sec.classList.remove('is-live');['--gap','--rin','--pk'].forEach(function(v){frame.style.removeProperty(v)});seam.style.transform='';
      halves.forEach(function(h){h.ch.forEach(function(li,i){li.classList.toggle('on',i===h.ch.length-1)})});mark(indLi.length-1);return}
    measure();live=true;sec.classList.add('is-live');
    halves.forEach(function(h){h.still.src=h.still.dataset.first+size()+'.webp'});
    /* clips are fetched only after the page has loaded and the film is within half a screen, so they never compete with first paint */
    function watch(){if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){load();io.disconnect()}},{rootMargin:'50% 0px'});io.observe(sec)}else load()}
    if(document.readyState==='complete')watch();else window.addEventListener('load',watch,{once:true});
    paint();
  }
  window.addEventListener('scroll',req,{passive:true});
  window.addEventListener('resize',function(){if(live){measure();req()}});
  if(RMQ.addEventListener)RMQ.addEventListener('change',enable);
  enable();
})();
