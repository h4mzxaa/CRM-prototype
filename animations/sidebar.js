(() => {
  const menu=document.getElementById('workspaceMenu');
  const trigger=document.getElementById('openMenu');
  const close=document.getElementById('closeMenu');
  const root=document.documentElement;
  const links=[...menu.querySelectorAll('.drawer-group button')];
  links.forEach((node,i)=>node.style.setProperty('--stagger', (90+i*32)+'ms'));
  let closing=false, timer;
  function openMenu(){
    if(menu.open)return;
    menu.classList.remove('leaving');
    trigger.setAttribute('aria-expanded','true');
    root.classList.add('drawer-open');
    menu.showModal();
    menu.querySelector('.drawer-inside').scrollTop=0;
    close.focus({preventScroll:true});
  }
  function dismiss(next){
    if(!menu.open||closing)return;
    closing=true;
    function finish(){
      if(!closing)return;
      clearTimeout(timer);
      menu.removeEventListener('animationend',onEnd);
      menu.close();
      menu.classList.remove('leaving');
      root.classList.remove('drawer-open');
      trigger.setAttribute('aria-expanded','false');
      trigger.focus({preventScroll:true});
      closing=false;
      if(next)next();
    }
    function onEnd(e){if(e.target===menu&&e.animationName==='drawer-out')finish()}
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){finish();return}
    menu.addEventListener('animationend',onEnd);
    menu.classList.add('leaving');
    timer=setTimeout(finish,320);
  }
  trigger.addEventListener('click',openMenu);
  close.addEventListener('click',()=>dismiss());
  menu.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
  menu.addEventListener('click',e=>{
    if(e.target===menu){dismiss();return}
    const link=e.target.closest('[data-screen],[data-shortcut]');
    if(link)dismiss(()=>window.dispatchEvent(new CustomEvent('orderbolt:navigate',{detail:link.dataset})));
  });
  document.addEventListener('keydown',e=>{
    if(!menu.open)return;
    if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();dismiss()}
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
      e.preventDefault();e.stopImmediatePropagation();
      dismiss(()=>document.getElementById('globalSearch').focus({preventScroll:true}));
    }
  },true);
})();
