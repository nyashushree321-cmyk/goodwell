const burger=document.querySelector('.burger'),menu=document.querySelector('#menu');
burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
menu.querySelectorAll('a').forEach(a=>a.onclick=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false)});
document.getElementById('yr').textContent=new Date().getFullYear();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
// highlight the pill of the service currently in view
const pills=[...document.querySelectorAll('.sp-nav a')],rows=pills.map(a=>document.querySelector(a.getAttribute('href')));
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=rows.indexOf(e.target);pills.forEach((p,k)=>p.classList.toggle('on',k===i));const cur=document.getElementById('spCur');if(cur)cur.textContent=pills[i].textContent;if(innerWidth>760)pills[i].scrollIntoView({inline:'center',block:'nearest'})}}),{rootMargin:'-35% 0px -55% 0px'});
rows.forEach(r=>spy.observe(r));

// phone dropdown: open/close the jump-to list
const spT=document.getElementById('spToggle'),spN=document.getElementById('spNav');
if(spT&&spN){
  const setOpen=o=>{spN.classList.toggle('open',o);spT.setAttribute('aria-expanded',o)};
  spT.addEventListener('click',()=>{const o=!spN.classList.contains('open');setOpen(o);if(o){menu.classList.remove('open');burger.setAttribute('aria-expanded',false)}});
  spN.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
  document.addEventListener('click',e=>{if(!e.target.closest('.sp-bar'))setOpen(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')setOpen(false)});
  burger.addEventListener('click',()=>setOpen(false));
  addEventListener('resize',()=>{if(innerWidth>760)setOpen(false)});
}
