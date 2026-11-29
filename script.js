const preloader=document.getElementById('preloader');
window.addEventListener('load',()=>setTimeout(()=>preloader.classList.add('hide'),650));
const menu=document.querySelector('.menu-toggle'),nav=document.getElementById('navlinks');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open?'true':'false')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
function tick(){const target=new Date('2027-02-11T11:39:00+05:30').getTime(),now=Date.now(),diff=Math.max(0,target-now);const vals={days:Math.floor(diff/86400000),hours:Math.floor(diff%86400000/3600000),minutes:Math.floor(diff%3600000/60000),seconds:Math.floor(diff%60000/1000)};Object.entries(vals).forEach(([id,v])=>document.getElementById(id).textContent=String(v).padStart(2,'0'))}
tick();setInterval(tick,1000);
const lightbox=document.getElementById('lightbox'),lightImg=lightbox.querySelector('img');
document.querySelectorAll('.gallery-tile').forEach(tile=>tile.addEventListener('click',()=>{const path=tile.dataset.photo;const img=new Image();img.onload=()=>{lightImg.src=path;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false')};img.onerror=()=>alert('Add your photograph at '+path+' to display it in the gallery.');img.src=path}));
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');lightImg.removeAttribute('src')}
lightbox.querySelector('button').addEventListener('click',closeLightbox);lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox()});
