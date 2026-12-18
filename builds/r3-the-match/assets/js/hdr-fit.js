/* Header fit guard (r6): if the header's items don't fit (any width, any language, any zoom),
   step down: 1) phone number -> icon, 2) main nav -> Menu button. Never lets items spill out. */
(function(){
  var INNER='.site-header .wrap', STEPS=['hdr-fit-1','hdr-fit-2'], root=document.documentElement, raf=0;
  function over(el){
    if(el.scrollWidth>el.clientWidth+1) return true;
    var r=el.getBoundingClientRect(), vw=root.clientWidth, R=Math.min(r.right,vw)+1, L=Math.max(r.left,0)-1;
    var k=el.querySelectorAll('a,button,nav');
    for(var i=0;i<k.length;i++){var e=k[i]; if(!e.offsetParent) continue; var b=e.getBoundingClientRect(); if(!b.width) continue;
      if(b.right>R||b.left<L) return true;
      if(e.tagName==='NAV' && e.scrollWidth>e.clientWidth+1) return true;}
    return false;
  }
  function fit(){
    raf=0; var el=document.querySelector(INNER); if(!el) return;
    STEPS.forEach(function(s){root.classList.remove(s)});
    for(var i=0;i<STEPS.length;i++){ if(!over(el)) break; root.classList.add(STEPS[i]); }
  }
  function q(){ if(!raf) raf=requestAnimationFrame(fit); }
  q(); addEventListener('resize',q); addEventListener('load',q);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(q);
  try{ new MutationObserver(q).observe(root,{attributes:true,attributeFilter:['lang']});
       var h=document.querySelector(INNER); if(h) new MutationObserver(q).observe(h,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden','lang']}); }catch(e){}
})();
