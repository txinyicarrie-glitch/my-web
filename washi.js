// One scroll schedule drives all ten paths; scrolling up reverses the same reveal.
(() => {
  const layers=[...document.querySelectorAll('.site-washi-layer')];
  if(!layers.length)return;
  const footer=document.querySelector('footer'),folder=document.querySelector('.hero-folder');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const records=layers.map(layer=>({layer,section:document.getElementById(layer.dataset.washiSection),paths:[...layer.querySelectorAll('.site-washi-path')].map(path=>({path,reveal:path.querySelector('.site-washi-unroll')}))}));
  const clamp=n=>Math.max(0,Math.min(1,n)),smooth=n=>{const t=clamp(n);return t*t*(3-2*t)};
  let frame=0,introStart=null;
  function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
  function paint(now){
    frame=0;
    const loading=document.body.classList.contains('page-loading');
    const opened=!folder||folder.classList.contains('has-opened');
    if(!loading&&opened&&introStart===null)introStart=now;
    const intro=motion.matches?1:introStart===null?0:smooth((now-introStart)/1400);
    const viewport=innerHeight;
    const headerHeight=document.querySelector('header')?.getBoundingClientRect?.()?.height||100;
    const scroller=document.scrollingElement||document.documentElement;
    const scrollTop=scroller.scrollTop;
    const maxScroll=Math.max(0,scroller.scrollHeight-viewport);
    for(const {layer,section,paths}of records){
      if(!section)continue;
      const rect=section.getBoundingClientRect();
      if(layer.dataset.washiSection==='contact'){
        const height=rect.height+(footer?.getBoundingClientRect().height||0)+'px';
        if(layer.style.height!==height)layer.style.height=height;
      }
      const extent=layer.getBoundingClientRect().height;
      for(const {path,reveal}of paths){
        // The paper and its tape share the section's natural document movement.
        const angle=Number(path.dataset.washiAngle)*Math.PI/180;
        const tipTop=rect.top+extent*Number(path.dataset.washiAt)-Math.abs(Math.sin(angle))*path.offsetWidth/2;
        // Fit each reveal into the remaining real scroll distance, so the final
        // tapes finish smoothly at the footer without needing to scroll past it.
        const revealStart=scrollTop+tipTop-viewport*.94;
        const revealDistance=Math.max(1,Math.min(viewport*.82,maxScroll-revealStart));
        // Both About tapes finish when the section reaches the navigation,
        // rather than waiting for their lower ends to pass through the screen.
        const aboutProgress=smooth((viewport*.94-rect.top)/Math.max(1,viewport*.94-headerHeight));
        // Welcome unrolls all the way with the folder, independent of scroll position.
        // Later sections keep their reversible scroll reveal.
        const p=loading?0:motion.matches?1:layer.dataset.washiSection==='home'?intro:layer.dataset.washiSection==='about'?aboutProgress:smooth((viewport*.94-tipTop)/revealDistance);
        const cover=((1-p)*100).toFixed(2)+'%';
        const value=path.dataset.washiDirection==='rtl'?`inset(0 0 0 ${cover})`:`inset(0 ${cover} 0 0)`;
        if(reveal.style.clipPath!==value)reveal.style.clipPath=value;
      }
    }
    if(!loading&&opened&&!motion.matches&&intro<1&&!document.hidden)schedule();
  }
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});
  document.addEventListener('visibilitychange',schedule);motion.addEventListener('change',schedule);
  if(typeof MutationObserver!=='undefined'){
    const observer=new MutationObserver(schedule);observer.observe(document.body,{attributes:true,attributeFilter:['class']});
    if(folder)observer.observe(folder,{attributes:true,attributeFilter:['class']});
  }
  if(typeof ResizeObserver!=='undefined'){const observer=new ResizeObserver(schedule);for(const {section}of records)if(section)observer.observe(section);if(footer)observer.observe(footer)}
  schedule();
})();
