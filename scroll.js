// Gentle wheel deceleration for the document; native nested/touch scrolling stays native.
(() => {
  const root=document.documentElement;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let target=0,frame=0,last=0,running=false,lastApplied=0,savedBehaviour='',returnTrip=null;
  const limit=()=>Math.max(0,(document.scrollingElement||root).scrollHeight-innerHeight);
  const clamp=n=>Math.max(0,Math.min(limit(),n));
  function stop(){
    if(!running)return;
    if(frame)cancelAnimationFrame(frame);
    frame=0;running=false;last=0;target=lastApplied=scrollY;
    root.style.scrollBehavior=savedBehaviour;
    if(returnTrip){returnTrip=null;root.classList.remove('is-returning-home');dispatchEvent(new Event('radio-scroll-mode'))}
  }
  function eligible(){return !motion.matches&&!document.hidden&&!document.fullscreenElement&&!document.body.classList.contains('page-loading')&&document.body.style.overflow!=='hidden'&&!document.querySelector('dialog[open]')}
  function animate(now){
    frame=0;
    if(!eligible()){stop();return}
    if(returnTrip){
      if(returnTrip.start===null)returnTrip.start=now;
      const p=Math.min(1,(now-returnTrip.start)/returnTrip.duration);
      const eased=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
      lastApplied=p===1?0:returnTrip.from*(1-eased);
      scrollTo(0,lastApplied);
      if(p===1)stop();else frame=requestAnimationFrame(animate);
      return;
    }
    target=clamp(target);
    const dt=last?Math.min((now-last)/1000,.05):1/60;last=now;
    const current=scrollY;
    const next=current+(target-current)*(1-Math.exp(-11*dt));
    lastApplied=Math.abs(target-next)<.5?target:next;
    scrollTo(0,lastApplied);
    if(lastApplied===target)stop();else frame=requestAnimationFrame(animate);
  }
  addEventListener('wheel',event=>{
    if(event.defaultPrevented||!event.cancelable||event.ctrlKey||event.metaKey||event.shiftKey||Math.abs(event.deltaX)>Math.abs(event.deltaY)||!eligible()||event.target.closest?.('input,textarea,select,video,[contenteditable="true"],[data-native-scroll]')){stop();return}
    const delta=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?innerHeight*.9:1);
    if(!delta)return;
    if(returnTrip)stop();
    if(!running){running=true;target=lastApplied=scrollY;last=0;savedBehaviour=root.style.scrollBehavior;root.style.scrollBehavior='auto'}
    target=clamp(target+delta);event.preventDefault();
    if(!frame)frame=requestAnimationFrame(animate);
  },{passive:false});
  addEventListener('scroll',()=>{if(running&&Math.abs(scrollY-lastApplied)>2)stop()},{passive:true});
  addEventListener('resize',stop,{passive:true});addEventListener('blur',stop);addEventListener('hashchange',stop);
  document.addEventListener('pointerdown',stop,true);
  document.addEventListener('keydown',event=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' ','Escape'].includes(event.key))stop()},true);
  document.addEventListener('click',event=>{
    const anchor=event.target.closest?.('a[href^="#"]');if(!anchor)return;
    stop();if(anchor.id!=='back-top')return;
    event.preventDefault();
    history.replaceState(history.state,'','#home');
    if(motion.matches){
      const previous=root.style.scrollBehavior;root.style.scrollBehavior='auto';
      scrollTo({top:0,left:0,behavior:'instant'});root.style.scrollBehavior=previous;return;
    }
    if(scrollY<=0)return;
    running=true;target=0;lastApplied=scrollY;savedBehaviour=root.style.scrollBehavior;root.style.scrollBehavior='auto';
    returnTrip={from:scrollY,start:null,duration:Math.min(1900,Math.max(1250,scrollY*.30))};
    root.classList.add('is-returning-home');dispatchEvent(new Event('radio-scroll-mode'));
    frame=requestAnimationFrame(animate);
  },true);
  document.addEventListener('visibilitychange',stop);motion.addEventListener('change',stop);
})();
