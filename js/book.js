(() => {
 const book=document.querySelector('#book'), pages=[...book.querySelectorAll('.spread')];
 const mobile=matchMedia('(max-width:720px)'), reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let current=-1, leaf=null, timer;
 let remaining=30000, last=performance.now(), paused=false, muted=false, unlocked=false;
 const audio=new Audio('assets/page-turn.mp3'); audio.volume=.55;
 function playTurn(){if(unlocked&&!muted){audio.currentTime=0;audio.play().catch(()=>{});}}
 function unlock(){if(unlocked)return;unlocked=true;audio.muted=true;audio.play().then(()=>{audio.pause();audio.currentTime=0;audio.muted=false;}).catch(()=>{audio.muted=false;});}
 document.addEventListener('pointerdown',unlock,{once:true});document.addEventListener('keydown',unlock,{once:true});
 function updateCountdown(){document.querySelectorAll('.seconds').forEach(e=>e.textContent=Math.ceil(remaining/1000)+'s');document.querySelectorAll('.pause-symbol').forEach(e=>e.textContent=paused?'▶':'Ⅱ');document.querySelectorAll('.countdown').forEach(e=>e.setAttribute('aria-label',paused?'Resume automatic page turns':'Pause automatic page turns'));}
 document.querySelectorAll('.countdown').forEach(b=>b.addEventListener('click',()=>{paused=!paused;last=performance.now();updateCountdown();}));
 document.querySelectorAll('.sound-toggle').forEach(b=>b.addEventListener('click',()=>{muted=!muted;document.querySelectorAll('.sound-toggle').forEach(x=>{x.textContent=muted?'♪ ×':'♪';x.setAttribute('aria-label',muted?'Enable page turn sound':'Mute page turn sound');});}));
 document.querySelectorAll('.logo-chip img').forEach(img=>{img.addEventListener('error',()=>img.hidden=true);if(img.complete&&!img.naturalWidth)img.hidden=true;});
 setInterval(()=>{const now=performance.now();if(!paused&&!document.hidden&&current>=0&&!leaf){remaining=Math.max(0,remaining-(now-last));if(!remaining){remaining=30000;go((current+1)%pages.length);}}last=now;updateCountdown();},200);
 document.addEventListener('visibilitychange',()=>{last=performance.now();});
 document.body.classList.add('book-ready');
 const go=i=>{if(i>=0&&i<pages.length) location.hash=pages[i].id;};
 function hints(){if(current<0)return;pages[current].querySelectorAll('.page-scroll').forEach(p=>{p.parentElement.querySelector('.scroll-hint').hidden=mobile.matches||p.scrollHeight-p.clientHeight-p.scrollTop<8;});}
 function clean(){clearTimeout(timer);leaf?.remove();leaf=null;}
 function face(panel,back){const f=document.createElement('div');f.className='flip-face'+(back?' back':'');const clone=panel.cloneNode(true);clone.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));clone.querySelectorAll('.page-corner,.scroll-hint').forEach(e=>e.remove());f.append(clone);clone.querySelector('.page-scroll').scrollTop=panel.querySelector('.page-scroll').scrollTop;return f;}
 function render(){const index=Math.max(0,pages.findIndex(p=>'#'+p.id===location.hash));if(index===current)return;clean();const old=current;const forward=old===pages.length-1&&index===0||index>old;
 if(old>=0&&!mobile.matches&&!reduced.matches){leaf=document.createElement('div');leaf.className='flip-leaf '+(forward?'forward':'backward');leaf.setAttribute('aria-hidden','true');leaf.inert=true;leaf.append(face(pages[old].querySelector(forward?'.right':'.left'),false),face(pages[index].querySelector(forward?'.left':'.right'),true));book.append(leaf);timer=setTimeout(clean,900);}
 if(old>=0)playTurn();remaining=30000;last=performance.now();updateCountdown();current=index;pages.forEach((p,i)=>{p.hidden=i!==index;p.classList.remove('enter');});const page=pages[index];page.querySelectorAll('.page-scroll').forEach(p=>p.scrollTop=0);window.scrollTo(0,0);void page.offsetWidth;page.classList.add('enter');document.querySelectorAll('[data-chapter]').forEach(a=>a.dataset.chapter===page.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));document.title=page.dataset.title+' | Mohammed Sarjun';requestAnimationFrame(hints);}
 pages.forEach((page,i)=>page.querySelectorAll('.left,.right').forEach(panel=>{const scroll=panel.querySelector('.page-scroll');scroll.addEventListener('scroll',hints,{passive:true});panel.querySelector('.scroll-hint').addEventListener('click',()=>scroll.scrollBy({top:scroll.clientHeight*.75,behavior:reduced.matches?'instant':'smooth'}));panel.addEventListener('click',e=>{if(mobile.matches||e.target.closest('a,button,input,textarea,select,summary')||window.getSelection()?.toString())return;go(panel.classList.contains('left')?i-1:(i+1)%pages.length);});}));
 window.addEventListener('hashchange',render);window.addEventListener('resize',()=>{clean();hints();});document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest('input,textarea,select,button,a,[contenteditable=true]'))return;if(e.key==='ArrowRight'){e.preventDefault();go((current+1)%pages.length);}if(e.key==='ArrowLeft'&&current>0){e.preventDefault();go(current-1);}});document.fonts?.ready.then(hints);window.addEventListener('load',hints);if(window.ResizeObserver){const observer=new ResizeObserver(hints);pages.forEach(p=>p.querySelectorAll('.page-scroll').forEach(e=>observer.observe(e)));}render();
})();
