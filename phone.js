// The supplied artwork stays unchanged; CSS aligns the lower-body landmarks.
(() => {
 const phone=document.querySelector('.contact-phone');if(!phone)return;
 const closed=phone.querySelector('.contact-phone-closed');
 let open=false,frame=0,point=null,lastPointer='mouse';
 function setOpen(value){
  open=value;phone.classList.toggle('is-open',value);phone.setAttribute('aria-expanded',String(value));
  phone.setAttribute('aria-label',value?'Close the flip phone':'Open the flip phone');
 }
 function paint(){
  frame=0;if(!point||document.hidden||document.body.classList.contains('page-loading')){setOpen(false);return}
  const area=phone.getBoundingClientRect();if(area.bottom<0||area.top>innerHeight){setOpen(false);return}
  const r=open?area:closed.getBoundingClientRect(),margin=open?32:28;
  setOpen(point.x>=r.left-margin&&point.x<=r.right+margin&&point.y>=r.top-margin&&point.y<=r.bottom+margin);
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
 function close(){point=null;setOpen(false)}
 document.addEventListener('pointermove',event=>{
  if(event.pointerType==='touch')return;
  point={x:event.clientX,y:event.clientY};schedule();
 },{passive:true});
 document.addEventListener('pointerleave',close);
 phone.addEventListener('pointerdown',event=>{lastPointer=event.pointerType});
 phone.addEventListener('focus',()=>{if(lastPointer!=='touch')setOpen(true)});phone.addEventListener('blur',close);
 phone.addEventListener('click',event=>{if(event.detail===0||lastPointer==='touch')setOpen(!open)});
 document.addEventListener('pointerdown',event=>{if(event.pointerType==='touch'&&!phone.contains(event.target))close()},{passive:true});
 addEventListener('scroll',()=>{if(point)schedule();else if(lastPointer==='touch')close()},{passive:true});
 addEventListener('resize',close,{passive:true});addEventListener('blur',close);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)close()});
})();
