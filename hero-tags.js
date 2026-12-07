// Decorative notes share the folder's one-time opening, then retract with scroll.
(() => {
 const section=document.querySelector('#home'),folder=document.querySelector('.hero-folder'),tray=document.querySelector('.hero-tags');
 if(!section||!folder||!tray)return;
 const tags=[...tray.querySelectorAll('[data-hero-tag]')],motion=matchMedia('(prefers-reduced-motion: reduce)');
 const mobileTurns=[-7,5,-5,6,7];
 const clamp=n=>Math.max(0,Math.min(1,n)),smooth=n=>{const t=clamp(n);return t*t*(3-2*t)};
 const tilt=new Map(tags.map(tag=>[tag,{surface:tag.querySelector('.hero-tag-surface'),x:0,y:0,tx:0,ty:0,enabled:false,rect:null}]));
 let frame=0,start=null,last=0;
 function schedule(){if(!frame&&!document.hidden)frame=requestAnimationFrame(paint)}
 function release(tag){const state=tilt.get(tag);state.tx=state.ty=0;state.rect=null;tag.dataset.hovered='false';schedule()}
 function releaseAll(){tags.forEach(release)}
 for(const tag of tags){
  function aim(event){
   const state=tilt.get(tag);if(!state.enabled||motion.matches||event.pointerType==='touch')return;
   tag.dataset.hovered='true';
   const r=state.rect||(state.rect=tag.getBoundingClientRect());
   const nx=Math.max(-1,Math.min(1,(event.clientX-r.left)/Math.max(1,r.width)*2-1));
   const ny=Math.max(-1,Math.min(1,(event.clientY-r.top)/Math.max(1,r.height)*2-1));
   state.tx=-ny*8;state.ty=nx*8;schedule();
  }
  tag.addEventListener('pointerenter',aim);tag.addEventListener('pointermove',aim);
  tag.addEventListener('pointerleave',()=>release(tag));tag.addEventListener('pointercancel',()=>release(tag));
 }
 function paint(now){
  frame=0;
  const dt=last?Math.min(64,now-last):16.667;last=now;
  let settling=false;
  const opened=folder.classList.contains('has-opened')&&!document.body.classList.contains('page-loading');
  if(opened&&start===null)start=now;
  const elapsed=start===null?0:now-start;
  const home=section.getBoundingClientRect(),f=folder.getBoundingClientRect(),area=tray.getBoundingClientRect();
  const header=document.querySelector('header')?.getBoundingClientRect().height||100;
  const retention=1-smooth((header-home.top)/Math.max(1,Math.min(home.height*.65,innerHeight*.6)));
  const mobile=innerWidth<=650;
  const origin=mobile?{x:f.left+f.width*.5,y:f.top+f.height*.12}:{x:f.right-f.width*.10,y:f.top+f.height*.46};
  const poses=tags.map((tag,i)=>{
   const entrance=motion.matches?1:smooth((elapsed-280-i*135)/780);
   const p=opened?(motion.matches?1:entrance*retention):0;
   const x=area.left+tag.offsetLeft+tag.offsetWidth*.5,y=area.top+tag.offsetTop+tag.offsetHeight*.5;
   return{tag,p,dx:(origin.x-x)*(1-p),dy:(origin.y-y)*(1-p),angle:(mobile?mobileTurns[i]:Number(tag.dataset.turn))+(i%2?16:-16)*(1-p),scale:.35+.65*p};
  });
  for(const {tag,p,dx,dy,angle,scale}of poses){
   const transform='translate3d('+dx.toFixed(2)+'px,'+dy.toFixed(2)+'px,0) rotate('+angle.toFixed(2)+'deg) scale('+scale.toFixed(3)+')';
   const opacity=String(smooth(p/.45).toFixed(3));
   if(tag.style.transform!==transform)tag.style.transform=transform;
   if(tag.style.opacity!==opacity)tag.style.opacity=opacity;
   const state=tilt.get(tag);state.enabled=p>.98&&!motion.matches&&!document.hidden;
   tag.style.pointerEvents=state.enabled?'auto':'none';
   if(!state.enabled){state.tx=state.ty=0;state.rect=null;tag.dataset.hovered='false'}
   for(const key of ['x','y']){
    const target=state['t'+key];
    state[key]=motion.matches?0:state[key]+(target-state[key])*(1-Math.exp(-dt/85));
    if(Math.abs(target-state[key])<.005)state[key]=target;
    if(state[key]!==target)settling=true;
    const value=state[key].toFixed(3)+'deg',property='--tag-tilt-'+key;
    if(state.surface.style.getPropertyValue(property)!==value)state.surface.style.setProperty(property,value);
   }
  }
  if(settling||(opened&&!motion.matches&&elapsed<280+(tags.length-1)*135+780))schedule();
  else last=0;
 }
 addEventListener('scroll',releaseAll,{passive:true});addEventListener('resize',releaseAll,{passive:true});addEventListener('pageshow',schedule);addEventListener('blur',releaseAll);
 document.addEventListener('visibilitychange',releaseAll);motion.addEventListener('change',releaseAll);
 new MutationObserver(schedule).observe(folder,{attributes:true,attributeFilter:['class']});
 new MutationObserver(schedule).observe(document.body,{attributes:true,attributeFilter:['class']});
 if(typeof ResizeObserver!=='undefined'){const observer=new ResizeObserver(schedule);observer.observe(section);observer.observe(folder);observer.observe(tray)}
 schedule();
})();
