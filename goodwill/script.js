const menu=document.querySelector(".menu"),nav=document.querySelector(".nav");
if(menu&&nav){menu.addEventListener("click",()=>{nav.classList.toggle("open");menu.textContent=nav.classList.contains("open")?"×":"☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.textContent="☰"}));}
const slides=[
{title:'Confidence in every<br>number. <em>Clarity in<br>every decision.</em>',text:'Accounting, statutory compliance, payroll and tax advisory services that help your business stay focused on what comes next.',image:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=90'},
{title:'Your business grows.<br><em>We keep the details</em><br>in order.',text:'From accurate books to timely filings, get dependable support from a team that understands your business.',image:'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2000&q=90'}
];
let active=0;const bg=document.querySelector('.hero-bg'),h=document.querySelector('.hero h1'),p=document.querySelector('.hero-copy>p'),current=document.querySelector('.hero-controls .current');
function changeSlide(n){active=(n+slides.length)%slides.length;const s=slides[active];h.innerHTML=s.title;p.textContent=s.text;bg.style.backgroundImage=`url("${s.image}")`;current.textContent=String(active+1).padStart(2,'0');}
document.querySelector('.next')?.addEventListener('click',()=>changeSlide(active+1));
document.querySelector('.prev')?.addEventListener('click',()=>changeSlide(active-1));
