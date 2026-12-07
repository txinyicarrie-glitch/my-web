// Shared project-tool credits for both the archive and the project viewer.
(()=>{
 const names={'after-effects':'After Effects',blender:'Blender',chatgpt:'ChatGPT',doubao:'Doubao',illustrator:'Illustrator',lovart:'Lovart',maya:'Maya',photoshop:'Photoshop','premiere-pro':'Premiere Pro','substance-painter':'Substance 3D Painter'};
 const projectTools={
  'What Does It Take to Be Twelve?':['blender','maya','premiere-pro'],
  'Rush Hour':['blender','substance-painter','premiere-pro'],
  'After Effects Showreel':['after-effects','illustrator','premiere-pro','doubao','chatgpt'],
  'Vibe Coding':['chatgpt'],
  'ONE BITE':['chatgpt','lovart','photoshop']
 };
 function render(host,file){
  if(!host)return;
  host.replaceChildren();host.classList.add('software-credit');
  const tools=projectTools[file]||[];host.hidden=!tools.length;if(!tools.length)return;
  const heading=document.createElement('p');heading.className='software-heading';heading.textContent=window.radioI18n.text('MADE WITH','使用软件');
  const list=document.createElement('ul');list.className='software-icons';list.setAttribute('aria-label',heading.textContent);
  for(const id of tools){
   const item=document.createElement('li'),button=document.createElement('button'),img=document.createElement('img'),label=document.createElement('span');
   button.type='button';button.className='software-icon';button.title=names[id];button.setAttribute('aria-label',names[id]);
   img.src='assets/software/'+id+'.webp';img.width=56;img.height=56;img.alt='';img.draggable=false;img.decoding='async';
   label.className='software-name';label.textContent=names[id];label.setAttribute('aria-hidden','true');button.append(img,label);item.append(button);list.append(item);
   button.addEventListener('click',()=>{button.classList.remove('is-popping');void button.offsetWidth;button.classList.add('is-popping')});
   button.addEventListener('animationend',()=>button.classList.remove('is-popping'));
  }
  host.append(heading,list);
 }
 window.radioSoftware={render};
})();
