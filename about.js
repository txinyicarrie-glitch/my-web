// Scroll changes the collage pose; the section itself always stays in the page.
(() => {
  const section=document.querySelector('#about');
  const scene=section?.querySelector('.about-scrapbook');
  const pin=section?.querySelector('.about-pin');
  if(!scene||!pin)return;
  const pieces=[...scene.querySelectorAll('.scrapbook-item[data-scrap]')];
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const poses={
    headset:{x:-.015,y:.015,turn:8,rest:-5,layer:5,desktopLayer:31,photo:true,mobile:[-.025,.037]},
    scarf:{x:.225,y:.12,turn:-12,rest:7,layer:1,photo:true,mobile:[.23,.16]},
    cheeks:{x:.23,y:-.17,turn:10,rest:-3,layer:3,photo:true,mobile:[.23,-.17]},
    kangaroo:{x:-.075,y:-.22,turn:10,rest:-6,layer:6,desktopLayer:32,photo:true,mobile:[-.30,-.17]},
    dress:{x:-.105,y:.18,turn:-8,rest:5,layer:2,photo:true,mobile:[-.425,.231]},
    label:{x:.18,y:.08,turn:-8,rest:-6,layer:7,mobile:[.22,.02]},
    skills:{x:.18,y:-.28,turn:16,rest:-5,layer:8},
    ribbon:{x:-.46,y:.30,turn:19,rest:13,layer:12,mobile:[-.46,-.53]},
    heart:{x:.23,y:.14,turn:-16,rest:15,layer:10,mobile:[-.06,.27]},
    star:{x:.24,y:.10,turn:12,rest:-12,layer:11,mobile:[.37,.02]},
    flower:{x:.06,y:-.19,turn:18,rest:12,layer:12,mobile:[-.45,-1.05]},
    butterfly:{x:-.05,y:-.20,turn:-18,rest:-13,layer:13,mobile:[-.06,-.43]},
    cherries:{x:.24,y:-.04,turn:-15,rest:-8,layer:14,mobile:[.35,-.52]},
    envelope:{x:-.37,y:-.21,turn:18,rest:8,layer:15}
  };
  const states=new Map(pieces.map(piece=>[piece,{x:0,y:0,pose:poses[piece.dataset.scrap]}]));
  const initialLayer=pose=>innerWidth>900?(pose.desktopLayer??pose.layer):pose.layer;
  let gathered=motion.matches?1:0,frame=0,last=0,topLayer=100,drag=null,active=false,inView=false,renderedExpansion=0;
  const canInteract=piece=>states.get(piece)?.pose.stationery?inView:active;
  const clamp=(n,min=0,max=1)=>Math.max(min,Math.min(max,n));
  const smooth=n=>{const t=clamp(n);return t*t*(3-2*t)};
  const headerHeight=()=>document.querySelector('header')?.getBoundingClientRect().height||100;
  function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
  function bringFront(piece){
    if(!canInteract(piece))return;
    pieces.forEach(item=>{item.classList.toggle('is-front',item===piece);item.setAttribute('aria-pressed',item===piece?'true':'false')});
    // Reorder stickers within their own range; the About ticket stays above them.
    if(topLayer>=900){
      [...pieces].sort((a,b)=>Number(a.style.zIndex)-Number(b.style.zIndex)).forEach((item,i)=>{item.style.zIndex=String(100+i)});
      topLayer=100+pieces.length;
    }
    piece.style.zIndex=String(++topLayer);
  }
  function finishDrag(cancel=false){
    if(!drag)return;
    const current=drag;drag=null;
    const state=states.get(current.piece);
    if(cancel){state.x=current.x;state.y=current.y}
    current.piece.classList.remove('is-dragging');
    if(current.piece.hasPointerCapture?.(current.id))current.piece.releasePointerCapture(current.id);
    schedule();
  }
  function reset(){
    finishDrag(true);topLayer=100;
    pieces.forEach(piece=>{const state=states.get(piece);state.x=state.y=0;piece.style.zIndex=String(initialLayer(state.pose));piece.classList.remove('is-front');piece.setAttribute('aria-pressed','false')});
    schedule();
  }
  pieces.forEach(piece=>{
    const state=states.get(piece);if(!state.pose)return;
    piece.style.zIndex=String(initialLayer(state.pose));
    piece.addEventListener('click',()=>bringFront(piece));
    piece.addEventListener('dragstart',event=>event.preventDefault());
    piece.addEventListener('pointerdown',event=>{
      if(event.isPrimary===false){finishDrag(true);return}
      if(!canInteract(piece)||(event.pointerType!=='touch'&&event.button!==0))return;
      finishDrag(false);bringFront(piece);if(event.pointerType!=='touch')piece.focus({preventScroll:true});
      drag={piece,id:event.pointerId,startX:event.clientX,startY:event.clientY,x:state.x,y:state.y,width:scene.getBoundingClientRect().width*Math.max(.55,state.pose.stationery?1:renderedExpansion),bounds:piece.getBoundingClientRect()};
      piece.classList.add('is-dragging');piece.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    piece.addEventListener('pointermove',event=>{
      if(!drag||drag.piece!==piece||drag.id!==event.pointerId)return;
      const b=drag.bounds;
      const dx=clamp(event.clientX-drag.startX,32-b.right,innerWidth-32-b.left);
      const dy=clamp(event.clientY-drag.startY,headerHeight()+32-b.bottom,innerHeight-32-b.top);
      state.x=drag.x+dx/drag.width;state.y=drag.y+dy/drag.width;
      schedule();event.preventDefault();
    });
    piece.addEventListener('pointerup',event=>{if(drag?.piece===piece&&drag.id===event.pointerId)finishDrag(false)});
    piece.addEventListener('pointercancel',()=>{if(drag?.piece===piece)finishDrag(true)});
    piece.addEventListener('lostpointercapture',()=>{if(drag?.piece===piece)finishDrag(true)});
    piece.addEventListener('keydown',event=>{
      if(!canInteract(piece)||event.altKey||event.ctrlKey||event.metaKey)return;
      if(event.key==='Escape'&&drag?.piece===piece){finishDrag(true);event.preventDefault();event.stopPropagation();return}
      const steps={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
      if(steps[event.key]||event.key==='Home'){
        finishDrag(false);bringFront(piece);
        if(event.key==='Home')state.x=state.y=0;
        else{const amount=(event.shiftKey?16:4)/(scene.getBoundingClientRect().width*Math.max(.55,state.pose.stationery?1:renderedExpansion));state.x+=steps[event.key][0]*amount;state.y+=steps[event.key][1]*amount}
        schedule();event.preventDefault();event.stopPropagation();
      }else if(piece.tagName!=='BUTTON'&&(event.key==='Enter'||event.key===' ')){
        bringFront(piece);event.preventDefault();event.stopPropagation();
      }
    });
  });
  document.querySelector('#reset-about')?.addEventListener('click',reset);
  function paint(timestamp){
    frame=0;
    const header=headerHeight(),rect=section.getBoundingClientRect(),bottom=rect.top+rect.height;
    const visible=rect.top<innerHeight&&bottom>header;
    inView=visible;
    pin.inert=!visible;pin.style.opacity='1';
    const entry=smooth((innerHeight*.92-rect.top)/Math.max(1,innerHeight*.92-header));
    scene.style.setProperty('--paper-rise',((1-entry)*18).toFixed(2)+'px');
    // Begin spreading while the scene is entering, before the full paper reaches the viewport.
    const reveal=smooth((innerHeight*.90-rect.top)/Math.max(1,innerHeight*.60));
    section.classList.toggle('is-about-active',rect.top<innerHeight*.95);
    // Hold the full collage until the next window actually enters the viewport.
    const workTop=document.querySelector('#work .archive')?.getBoundingClientRect().top??bottom;
    const closing=smooth((innerHeight-workTop)/Math.max(1,innerHeight*.70));
    const returning=document.documentElement?.classList?.contains('is-returning-home');
    const target=returning?0:motion.matches?1:drag?gathered:reveal*(1-closing);
    const dt=last?Math.min((timestamp-last)/1000,.06):1/60;last=timestamp;
    gathered=returning?0:motion.matches?1:!visible?target:gathered+(target-gathered)*(1-Math.exp(-12*dt));
    if(Math.abs(target-gathered)<.0005)gathered=target;
    renderedExpansion=gathered;
    active=visible&&renderedExpansion>.55;
    section.classList.toggle('is-collage-ready',active);
    if(drag&&!canInteract(drag.piece))finishDrag(false);
    const width=scene.getBoundingClientRect().width,mobile=innerWidth<=650;
    pieces.forEach(piece=>{
      const state=states.get(piece),pose=state.pose;if(!pose)return;
      if(Number(piece.style.zIndex)<100)piece.style.zIndex=String(initialLayer(pose));
      const expansion=pose.stationery?1:renderedExpansion,folded=1-expansion;
      const offset=mobile?(pose.mobile||[pose.x*.7,pose.y*.7]):[pose.x,pose.y];
      const scale=(pose.photo ? .72 : .58)+(pose.photo ? .28 : .42)*expansion;
      piece.inert=!canInteract(piece);piece.style.opacity='1';
      piece.style.transform=`translate3d(${((offset[0]*folded+state.x*expansion)*width).toFixed(2)}px, ${((offset[1]*folded+state.y*expansion)*width).toFixed(2)}px, 0) rotate(${(pose.rest+pose.turn*folded).toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    });
    if(gathered!==target&&!frame)frame=requestAnimationFrame(paint);else if(gathered===target)last=0;
  }
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});
  addEventListener('radio-scroll-mode',schedule);
  addEventListener('pageshow',schedule);addEventListener('blur',()=>finishDrag(true));
  document.addEventListener('animationend',event=>{if(event.animationName==='page-reveal')schedule()});
  motion.addEventListener('change',schedule);
  if(typeof ResizeObserver!=='undefined'){
    const note=section.querySelector('.about-window');
    const observer=new ResizeObserver(()=>{
      // The centred collage keeps its shape while long biographies get enough room below.
      if(innerWidth>650&&note&&Number.isFinite(note.offsetHeight)){
        scene.style.setProperty('--about-note-height',note.offsetHeight+'px');
        const sceneHeight=scene.getBoundingClientRect().height;
        const noteBottom=note.offsetTop+note.offsetHeight;
        const needed=Math.ceil(Math.max(sceneHeight,noteBottom)+32)+'px';
        if(pin.style.minHeight!==needed)pin.style.minHeight=needed;
      }else if(pin.style.minHeight)pin.style.minHeight='';
      schedule();
    });
    observer.observe(section);observer.observe(scene);if(note)observer.observe(note);
  }
  schedule();
})();
