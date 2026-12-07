// A fresh mobile visit starts at Welcome rather than restoring an old scroll/hash.
(() => {
  const mobile=matchMedia('(max-width:650px)');
  function home(){
    if(!mobile.matches)return;
    history.scrollRestoration='manual';
    if(location.hash!=='#home')history.replaceState(history.state,'','#home');
    const root=document.documentElement,previous=root.style.scrollBehavior;
    root.style.scrollBehavior='auto';
    window.scrollTo(0,0);
    root.style.scrollBehavior=previous;
  }
  window.radioStart={home};
  home();
  window.addEventListener('pageshow',event=>{if(!event.persisted)home()});
})();
