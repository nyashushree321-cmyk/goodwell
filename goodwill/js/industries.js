const burger=document.querySelector('.burger');
const menu=document.querySelector('#menu');
if(burger&&menu){
  burger.addEventListener('click',()=>{
    const open=menu.classList.toggle('open');
    burger.setAttribute('aria-expanded',String(open));
  });
  menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded','false');
  }));
}
const year=document.querySelector('#yr');
if(year) year.textContent=new Date().getFullYear();
