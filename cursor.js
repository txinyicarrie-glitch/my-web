// Small, short-lived star stickers; the actual pointer is a native CSS cursor.
// Mouse clicks, touch taps and native page swipes share these shapes and colours.
(() => {
  const fine=matchMedia('(any-hover: hover) and (any-pointer: fine)');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const canvas=document.createElement('canvas');
  const ctx=canvas.getContext('2d');
  if(!ctx) return;
  canvas.className='cursor-star-trail';
  canvas.setAttribute('aria-hidden','true');
  const colours=[['#dda0b8','#aa6687'],['#c7b3db','#9481b5'],['#edcf86','#be9d58'],['#a8b8d1','#8291b1']];
  const particles=[];
  let frame=0,lastPoint=null,lastEmission=-Infinity,tap=null,touchId=null;
  let width=0,height=0;
  const enabled=()=>!reduced.matches&&!document.hidden&&!document.fullscreenElement;
  function clear() {
    particles.length=0;lastPoint=null;lastEmission=-Infinity;tap=null;touchId=null;
    if(frame)cancelAnimationFrame(frame);
    frame=0;ctx.clearRect(0,0,width,height);
  }
  function mount(host=document.body) {
    if(canvas.parentNode!==host){clear();host.append(canvas)}
  }
  function resize() {
    width=innerWidth;height=innerHeight;
    const dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    const activeTouch=touchId;
    ctx.setTransform(dpr,0,0,dpr,0,0);clear();touchId=activeTouch;
  }
  function drawStar(p,age) {
    const t=age/p.life;
    const scale=(.7+.3*Math.sin(Math.min(1,t*4)*Math.PI/2))*(1-t*.45);
    ctx.save();
    ctx.translate(p.x+p.drift*t,p.y+(p.lift??14)*t);
    ctx.rotate(p.angle+t*p.spin);
    ctx.scale(scale,scale);
    ctx.globalAlpha=(1-t)**1.5*.85;
    ctx.lineWidth=.85;ctx.lineJoin='round';
    ctx.fillStyle=p.colour[0];ctx.strokeStyle=p.colour[1];
    ctx.beginPath();
    const points=p.kind===0?4:5;
    for(let i=0;i<points*2;i++){
      const angle=-Math.PI/2+i*Math.PI/points;
      const r=i%2===0?p.size:p.size*(points===4?.24:.46);
      const x=Math.cos(angle)*r,y=Math.sin(angle)*r*(points===4?1.12:1);
      i?ctx.lineTo(x,y):ctx.moveTo(x,y);
    }
    ctx.closePath();
    if(p.kind!==2)ctx.fill();
    ctx.stroke();
    // A tiny cream facet gives the filled stars a soft sticker-like glint.
    if(p.kind===1){
      ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-p.size*.8);ctx.lineTo(p.size*.35,-p.size*.12);ctx.closePath();
      ctx.fillStyle='#fff3df';ctx.globalAlpha*=.65;ctx.fill();
    }
    ctx.restore();
  }
  function animate(now) {
    frame=0;
    if(!enabled()){clear();return}
    ctx.clearRect(0,0,width,height);
    for(let i=particles.length-1;i>=0;i--){
      const p=particles[i],age=now-p.born;
      if(age>=p.life)particles.splice(i,1);
      else drawStar(p,Math.max(0,age));
    }
    if(particles.length)frame=requestAnimationFrame(animate);
  }
  function move(event) {
    if(event.pointerType!=='mouse'||!fine.matches||!enabled()||document.body.classList.contains('page-loading'))return;
    if(event.target.closest?.('video,input,textarea,[contenteditable="true"]')){lastPoint=null;return}
    emitTrail(event.clientX,event.clientY,event.target);
  }
  function emitTrail(x,y,target) {
    mount(target.closest?.('dialog[open]')||document.body);
    const point={x,y};
    if(!lastPoint){lastPoint=point;return}
    const dx=point.x-lastPoint.x,dy=point.y-lastPoint.y,distance=Math.hypot(dx,dy);
    const now=performance.now();
    if(distance<13||now-lastEmission<24)return;
    const count=Math.min(3,Math.floor(distance/17)||1);
    for(let i=1;i<=count;i++){
      const t=i/count;
      particles.push({x:lastPoint.x+dx*t-3,y:lastPoint.y+dy*t+8,
        born:now,life:550+Math.random()*250,size:4+Math.random()*3.5,
        drift:(Math.random()-.5)*12,angle:(Math.random()-.5)*.8,
        spin:(Math.random()-.5)*1.2,kind:Math.floor(Math.random()*3),
        colour:colours[Math.floor(Math.random()*colours.length)]});
    }
    if(particles.length>28)particles.splice(0,particles.length-28);
    lastPoint=point;lastEmission=now;
    if(!frame)frame=requestAnimationFrame(animate);
  }
  // Native scrolling cancels Pointer Events, so use passive Touch Events for swipes.
  // These listeners observe the gesture without cancelling scrolling or taking capture.
  function swipeStart(event) {
    if(event.touches.length!==1){touchId=null;lastPoint=null;tap=null;return}
    if(!enabled()||document.body.classList.contains('page-loading')||event.target.closest?.('video,input,textarea,select,[contenteditable="true"]'))return;
    const touch=event.touches[0];
    mount(event.target.closest?.('dialog[open]')||document.body);
    touchId=touch.identifier;lastPoint={x:touch.clientX,y:touch.clientY};lastEmission=-Infinity;
  }
  function swipeMove(event) {
    if(event.touches.length!==1){touchId=null;lastPoint=null;return}
    if(touchId===null||!enabled()||document.body.classList.contains('page-loading'))return;
    const touch=event.touches[0];
    if(touch.identifier===touchId)emitTrail(touch.clientX,touch.clientY,event.target);
  }
  function swipeEnd(){touchId=null;lastPoint=null}
  function pressStart(event) {
    if(!['mouse','touch'].includes(event.pointerType))return;
    if(event.isPrimary===false){tap=null;return}
    if(event.pointerType==='mouse'&&event.button!==0){tap=null;return}
    if(!enabled()||document.body.classList.contains('page-loading')||event.target.closest?.('video,input,textarea,select,[contenteditable="true"]'))return;
    mount(event.target.closest?.('dialog[open]')||document.body);
    tap={id:event.pointerId,type:event.pointerType,x:event.clientX,y:event.clientY,born:performance.now()};
  }
  function pressMove(event) {
    if(tap&&event.pointerId===tap.id&&Math.hypot(event.clientX-tap.x,event.clientY-tap.y)>12)tap=null;
  }
  function pressEnd(event) {
    if(!tap||event.pointerId!==tap.id||event.pointerType!==tap.type)return;
    const start=tap;tap=null;
    const now=performance.now();
    if(!enabled()||document.body.classList.contains('page-loading')||(start.type==='touch'&&now-start.born>600)||Math.hypot(event.clientX-start.x,event.clientY-start.y)>12)return;
    mount(event.target.closest?.('dialog[open]')||document.body);
    for(let i=0;i<7;i++){
      const angle=i*Math.PI*2/7-Math.PI/2;
      const spread=26+Math.random()*18;
      particles.push({x:event.clientX+Math.cos(angle)*7,y:event.clientY+Math.sin(angle)*7,
        born:now,life:550+Math.random()*250,size:5+Math.random()*3.5,
        drift:Math.cos(angle)*spread,lift:Math.sin(angle)*spread-12,
        angle:(Math.random()-.5)*.8,spin:(Math.random()-.5)*1.2,kind:i%3,
        colour:colours[i%colours.length]});
    }
    if(particles.length>28)particles.splice(0,particles.length-28);
    if(!frame)frame=requestAnimationFrame(animate);
  }
  function sync(){clear();if(enabled())mount();else canvas.remove()}
  document.addEventListener('pointermove',event=>{move(event);pressMove(event)},{passive:true});
  document.addEventListener('pointerdown',pressStart,{passive:true});
  document.addEventListener('pointerup',pressEnd,{passive:true});
  document.addEventListener('pointercancel',()=>{tap=null},{passive:true});
  document.addEventListener('touchstart',swipeStart,{passive:true});
  document.addEventListener('touchmove',swipeMove,{passive:true});
  document.addEventListener('touchend',swipeEnd,{passive:true});
  document.addEventListener('touchcancel',swipeEnd,{passive:true});
  document.addEventListener('scroll',()=>{tap=null},{passive:true,capture:true});
  document.addEventListener('pointerout',event=>{if(!event.relatedTarget)lastPoint=null},{passive:true});
  document.addEventListener('visibilitychange',sync);
  document.addEventListener('fullscreenchange',sync);
  document.addEventListener('close',()=>{
    clear();if(enabled())mount([...document.querySelectorAll('dialog[open]')].pop()||document.body);
  },true);
  addEventListener('resize',resize,{passive:true});
  addEventListener('blur',clear);
  fine.addEventListener('change',sync);reduced.addEventListener('change',sync);
  resize();sync();
})();
