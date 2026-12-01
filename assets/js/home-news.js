const carousel=document.querySelector('.home-carousel');
const slides=[...carousel.querySelectorAll('.home-slide')];
const tabs=[...carousel.querySelectorAll('[data-slide]')];
const pause=carousel.querySelector('[data-pause]');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current=0,paused=reduced.matches,hovering=false,focused=false;
function show(index){current=(index+slides.length)%slides.length;slides.forEach((s,i)=>{s.hidden=i!==current;s.inert=i!==current});tabs.forEach((t,i)=>t.setAttribute('aria-pressed',String(i===current)))}
function label(){pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Reprendre le défilement automatique':'Mettre le défilement automatique en pause')}
tabs.forEach((t,i)=>t.onclick=()=>show(i));
pause.onclick=()=>{paused=!paused;label()};
carousel.addEventListener('mouseenter',()=>{hovering=true});carousel.addEventListener('mouseleave',()=>{hovering=false});
carousel.addEventListener('focusin',()=>{focused=true});carousel.addEventListener('focusout',e=>{focused=carousel.contains(e.relatedTarget)});
reduced.addEventListener('change',e=>{if(e.matches){paused=true;label()}});
setInterval(()=>{if(!paused&&!hovering&&!focused&&!document.hidden)show(current+1)},8000);
show(0);label();
