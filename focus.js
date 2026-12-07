// Pointer/touch interactions do not show keyboard focus rings after modal restoration.
(() => {
  const root=document.documentElement;
  root.dataset.inputMode='pointer';
  document.addEventListener('pointerdown',()=>{root.dataset.inputMode='pointer'},true);
  document.addEventListener('keydown',event=>{
    if(event.altKey||event.ctrlKey||event.metaKey)return;
    if(['Tab','Enter',' ','Escape','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(event.key))root.dataset.inputMode='keyboard';
  },true);
})();
