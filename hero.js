// React Bits FolderFloat hinge adapted for a one-time Welcome reveal.
// Copyright (c) 2026 David Haz - MIT + Commons Clause; see components/FolderFloat/LICENSE.md.
(() => {
  const folder=document.querySelector('.hero-folder');
  const welcome=folder?.querySelector('.welcome');
  if(!folder||!welcome)return;
  let opened=false;
  welcome.inert=true;
  function open(){
    if(opened)return;
    opened=true;
    folder.toggleAttribute('data-open',true);
    folder.classList.add('has-opened');
    welcome.inert=false;
  }
  window.radioHero={open};
  if(!document.body.classList.contains('page-loading'))open();
})();
