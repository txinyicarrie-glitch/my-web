// Full-screen asset progress finishes before the homepage folder opens.
(() => {
  const overlay=document.querySelector('#page-loader');
  const bar=document.querySelector('#load-progress');
  const fill=document.querySelector('#load-progress-fill');
  const percent=document.querySelector('#load-percent');
  const status=document.querySelector('#intro-status');
  const images=[...document.querySelectorAll('main img')];
  const projectCount=Number(document.querySelector('#work').dataset.projectCount);
  const tasks=new Map([...images.map((_,i)=>['image-'+i,null]),...Array.from({length:projectCount},(_,i)=>[['model-'+i,null],['art-'+i,null]]).flat(),['fonts',null]]);
  let completed=false,unavailable=false,revealed=false;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function reveal(){
    if(revealed)return;revealed=true;clearTimeout(slowTimer);
    window.radioStart?.home();
    document.body.classList.remove('page-loading');
    document.body.classList.add('page-entering');
    setTimeout(()=>window.radioHero?.open(),reduced?0:420);
    overlay.classList.add('leaving');
    setTimeout(()=>{overlay.hidden=true;document.body.classList.remove('page-entering')},reduced?0:900);
  }
  function settle(key,ok=true){
    if(!tasks.has(key)||tasks.get(key)!==null)return;
    tasks.set(key,ok);if(!ok)unavailable=true;
    const done=[...tasks.values()].filter(v=>v!==null).length;
    const progress=Math.floor(done/tasks.size*100);
    bar.setAttribute('aria-valuenow',String(progress));fill.style.width=progress+'%';percent.textContent=progress+'%';
    if(done===tasks.size&&!completed){
      completed=true;clearTimeout(slowTimer);
      status.textContent=unavailable?'Ready — some previews are unavailable.':"Ready. Welcome to Carrie's Web.";
      setTimeout(reveal,reduced?0:280);
    }
  }
  const slowTimer=setTimeout(()=>{if(completed||revealed)return;status.textContent='Some previews are taking longer. You can continue while they load.';document.querySelector('#continue-loading').hidden=false},12000);
  document.querySelector('#continue-loading').onclick=reveal;
  window.radioIntro={settle,archiveFailed(){for(let i=0;i<projectCount;i++){settle('model-'+i,false);settle('art-'+i,false)}}};
  images.forEach((img,i)=>{if(img.complete)settle('image-'+i,img.naturalWidth>0);else{img.addEventListener('load',()=>settle('image-'+i),{once:true});img.addEventListener('error',()=>settle('image-'+i,false),{once:true})}});
  if(document.fonts)document.fonts.ready.then(()=>settle('fonts'),()=>settle('fonts',false));else settle('fonts');
})();
