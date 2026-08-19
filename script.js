(() => {
  const scenes=[...document.querySelectorAll('.scene')];
  const nav=[...document.querySelectorAll('[data-section]')];
  const progress=document.getElementById('progress');
  const pageNumber=document.getElementById('pageNumber');
  const pageFill=document.getElementById('pageFill');
  const menu=document.getElementById('menu');
  const navEl=document.getElementById('nav');
  const cursor=document.getElementById('cursorLight');

  function group(id){
    if(['home','cs2046'].includes(id))return'home';
    if(['questions','selected'].includes(id))return'questions';
    if(id==='desired')return'desired';
    if(id==='undesired')return'undesired';
    if(id==='expected')return'expected';
    return'members';
  }

  const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in-view')}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

  const sectionObserver=new IntersectionObserver(entries=>{
    const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
    if(!visible)return;
    const scene=visible.target, page=Number(scene.dataset.page||1);
    pageNumber.textContent=String(page).padStart(2,'0');
    pageFill.style.height=`${(page/16)*100}%`;
    const g=group(scene.id);
    nav.forEach(a=>a.classList.toggle('active',a.dataset.section===g));
  },{threshold:[.32,.5,.7]});
  scenes.forEach(s=>sectionObserver.observe(s));

  function updateProgress(){
    const max=document.documentElement.scrollHeight-innerHeight;
    progress.style.width=`${max>0?(scrollY/max)*100:0}%`;
  }
  addEventListener('scroll',updateProgress,{passive:true});updateProgress();

  menu?.addEventListener('click',()=>{const open=navEl.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
  navEl?.addEventListener('click',e=>{if(e.target.closest('a')){navEl.classList.remove('open');menu?.setAttribute('aria-expanded','false')}});

  // Keep the mobile/tablet navigation stable across resize/orientation changes.
  const closeMenu=()=>{navEl?.classList.remove('open');menu?.setAttribute('aria-expanded','false')};
  addEventListener('resize',()=>{if(innerWidth>1320)closeMenu()},{passive:true});
  addEventListener('orientationchange',closeMenu,{passive:true});
  addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
  document.addEventListener('pointerdown',e=>{if(navEl?.classList.contains('open')&&!navEl.contains(e.target)&&!menu?.contains(e.target))closeMenu()});

  function currentIndex(){let best=0,d=Infinity;scenes.forEach((s,i)=>{const x=Math.abs(s.getBoundingClientRect().top);if(x<d){d=x;best=i}});return best}
  addEventListener('keydown',e=>{
    if(['ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault();scenes[Math.min(scenes.length-1,currentIndex()+1)].scrollIntoView({behavior:'smooth'})}
    else if(['ArrowUp','PageUp'].includes(e.key)){e.preventDefault();scenes[Math.max(0,currentIndex()-1)].scrollIntoView({behavior:'smooth'})}
    else if(e.key==='Home'){e.preventDefault();scenes[0].scrollIntoView({behavior:'smooth'})}
    else if(e.key==='End'){e.preventDefault();scenes.at(-1).scrollIntoView({behavior:'smooth'})}
  });

  addEventListener('pointermove',e=>{if(!cursor)return;cursor.style.left=`${e.clientX}px`;cursor.style.top=`${e.clientY}px`},{passive:true});

  const emberHost=document.getElementById('embers');
  if(emberHost&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const n=Math.min(22,Math.max(10,Math.round(innerWidth/90)));
    for(let i=0;i<n;i++){const p=document.createElement('i');p.className='ember-dot';p.style.left=`${(i*41)%101}%`;p.style.setProperty('--drift',`${((i*31)%80)-40}px`);p.style.setProperty('--dur',`${9+((i*7)%8)}s`);p.style.setProperty('--delay',`${-((i*13)%12)}s`);emberHost.appendChild(p)}
  }
})();
