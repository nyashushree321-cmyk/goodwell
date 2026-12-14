const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

// nav
const burger=$('.burger'),menu=$('#menu');
if(burger&&menu){
  burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false)}));
}

// compliance calendar (only runs if that section is present on the page)
const g=$('#calGrid'),calList=$('#calList');
if(g&&calList){
  const due={7:"TDS payment",11:"GSTR-1",15:"PF & ESI",20:"GSTR-3B & professional tax",30:"Month-end MIS"};
  for(let d=1;d<=30;d++)g.insertAdjacentHTML('beforeend',`<i data-d="${d}" class="${due[d]?'due':''}">${d}</i>`);
  calList.innerHTML=Object.entries(due).map(([d,n])=>`<li data-d="${d}">${n}, ${d}th</li>`).join('');
  const keys=Object.keys(due);
  const tick=n=>{const d=keys[n];g.querySelector(`[data-d="${d}"]`).classList.add('ok');calList.querySelector(`[data-d="${d}"]`).classList.add('ok');if(n===keys.length-1){const s=$('#calStatus');if(s){s.textContent='All filed on time';s.classList.add('done')}}};
  keys.forEach((_,n)=>reduce?tick(n):setTimeout(()=>tick(n),900+n*750));
}

// contact form -> email
const form=$('#form');
if(form){
  form.onsubmit=e=>{
    e.preventDefault();
    const f=new FormData(e.target),b=`Name: ${f.get('name')}\nPhone: ${f.get('phone')}\nEmail: ${f.get('email')}\nNeed: ${f.get('need')}\n\n${f.get('msg')}`;
    location.href=`mailto:teamgoodwill878@gmail.com?subject=${encodeURIComponent('Enquiry from '+f.get('name'))}&body=${encodeURIComponent(b)}`;
    const m=$('#fmsg');if(m)m.textContent='Opening your email app to send the enquiry. You can also call us on +91-88614 72538.';
  };
}
const yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();

// hero slider (auto-advance, arrows, dots, swipe, pause on hover)
const sl=[...document.querySelectorAll('.hs2 .slide')],dots=$('#dots');
let cur=0,timer,lastUser=0;
if(sl.length){
  if(dots)sl.forEach((_,i)=>{const d=document.createElement('i');d.onclick=()=>go(i,1);dots.append(d)});
  function go(i,user){
    if(user){const t=Date.now();if(t-lastUser<350)return;lastUser=t}
    cur=(i+sl.length)%sl.length;
    sl.forEach((s,k)=>s.classList.toggle('on',k===cur));
    if(dots)[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===cur));
    if(user)auto();
  }
  function auto(){clearInterval(timer);if(!reduce)timer=setInterval(()=>go(cur+1),6000)}
  const prev=$('#prev'),next=$('#next');
  if(prev)prev.onclick=()=>go(cur-1,1);
  if(next)next.onclick=()=>go(cur+1,1);
  const hs=$('.hs2');
  if(hs){
    hs.addEventListener('mouseenter',()=>clearInterval(timer));
    hs.addEventListener('mouseleave',auto);
    let x0=null;
    hs.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
    hs.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)go(cur+(dx<0?1:-1),1);x0=null});
  }
  go(0);auto();
}

// preselect service from services page links (index.html?need=payroll#contact)
(()=>{const m={accounting:'Accounting & bookkeeping',compliance:'Statutory compliance',payroll:'Payroll management',allied:'Allied services',reporting:'Management reporting'};const n=new URLSearchParams(location.search).get('need'),sel=document.querySelector('#form select[name=need]');if(n&&m[n]&&sel)sel.value=m[n]})();
