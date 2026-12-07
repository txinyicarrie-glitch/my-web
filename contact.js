// CSS owns the steady spin; a separate angle adds mouse/touch rotation without resetting it.
(() => {
  const section=document.querySelector('#contact');
  if(!section)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const disc=section.querySelector?.('.contact-disc'),turntable=section.querySelector?.('.contact-turntable');
  let visible=false,drag=null,offset=0;
  function finish(){
    if(!drag)return;
    const id=drag.id;drag=null;
    section.classList.remove('is-disc-dragging');
    if(disc.hasPointerCapture?.(id))disc.releasePointerCapture(id);
  }
  function sync(){
    const available=visible&&!document.hidden&&!document.body.classList.contains('page-loading');
    if(!available)finish();
    section.classList.toggle('is-disc-playing',available&&!reduced.matches);
  }
  if(disc&&turntable){
    function pointer(e){
      const r=turntable.getBoundingClientRect();
      const x=e.clientX-r.left-r.width*.4928,y=e.clientY-r.top-r.height*.4964;
      return {angle:Math.atan2(y,x),radius:Math.hypot(x,y),size:Math.min(r.width,r.height)};
    }
    function rotate(delta){offset+=delta;disc.style.rotate=offset.toFixed(3)+'deg'}
    disc.addEventListener('pointerdown',e=>{
      if(e.isPrimary===false){finish();return}
      if((e.pointerType!=='touch'&&e.button!==0)||!visible||document.hidden||document.body.classList.contains('page-loading'))return;
      const p=pointer(e);
      // Do not grab the transparent corners or the centre opening.
      if(p.radius<p.size*.075||p.radius>p.size*.48)return;
      finish();drag={id:e.pointerId,angle:p.angle};
      section.classList.add('is-disc-dragging');
      disc.setPointerCapture(e.pointerId);e.preventDefault();
    });
    disc.addEventListener('pointermove',e=>{
      if(!drag||drag.id!==e.pointerId)return;
      const p=pointer(e);if(p.radius<p.size*.04)return;
      let delta=p.angle-drag.angle;
      if(delta>Math.PI)delta-=Math.PI*2;
      if(delta<-Math.PI)delta+=Math.PI*2;
      rotate(delta*180/Math.PI);drag.angle=p.angle;e.preventDefault();
    });
    for(const type of ['pointerup','pointercancel','lostpointercapture'])disc.addEventListener(type,e=>{if(drag?.id===e.pointerId)finish()});
    disc.addEventListener('dragstart',e=>e.preventDefault());
    disc.addEventListener('keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
      finish();rotate((e.key==='ArrowLeft'?-1:1)*(e.shiftKey?45:15));e.preventDefault();e.stopPropagation();
    });
    addEventListener('blur',finish);addEventListener('resize',finish,{passive:true});
  }
  if(typeof IntersectionObserver!=='undefined')new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);sync()},{threshold:.1}).observe(section);
  else{visible=true;sync()}
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',sync);
  if(typeof MutationObserver!=='undefined')new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
})();
