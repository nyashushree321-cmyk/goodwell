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

// hero slider: word-by-word headline, progress dots, arrows, swipe, mouse parallax
(()=>{
  const hero=$('.gh');if(!hero)return;
  const sl=[...hero.querySelectorAll('.gh-slide')],pager=$('#dots'),count=$('#ghCount');
  // split headlines into animated words (keeps the <em> highlight)
  let wi=0;
  const wrap=(node)=>{
    [...node.childNodes].forEach(n=>{
      if(n.nodeType===3){
        const f=document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(t=>{
          if(!t)return;
          if(/^\s+$/.test(t)){f.append(' ');return}
          const w=document.createElement('span');w.className='w';w.style.setProperty('--i',wi++);
          const s=document.createElement('span');s.textContent=t;w.append(s);f.append(w);
        });
        n.replaceWith(f);
      }else if(n.nodeType===1)wrap(n);
    });
  };
  sl.forEach(s=>{wi=0;const h=s.querySelector('h1');if(h){const label=h.textContent;h.setAttribute('aria-label',label);wrap(h);h.querySelectorAll('.w').forEach(w=>w.setAttribute('aria-hidden','true'))}});
  let cur=0,lastUser=0;
  const dots=sl.map((_,i)=>{const d=document.createElement('button');d.className='gh-dot';d.type='button';d.setAttribute('aria-label','Go to slide '+(i+1));d.innerHTML='<i></i>';d.onclick=()=>go(i,1);pager.append(d);return d});
  const DUR=7000;let remaining=DUR,lastT=performance.now(),paused=false;
  function go(i,user){
    if(user){const t=Date.now();if(t-lastUser<350)return;lastUser=t}
    const n=(i+sl.length)%sl.length;
    if(n===cur&&sl[n].classList.contains('on'))return;
    sl[cur].classList.remove('on');dots[cur].classList.remove('on');
    cur=n;remaining=DUR;
    void hero.offsetWidth;
    sl[cur].classList.add('on');dots[cur].classList.add('on');
    if(count)count.textContent=String(cur+1).padStart(2,'0')+' / '+String(sl.length).padStart(2,'0');
  }
  sl[0].classList.add('on');dots[0].classList.add('on');
  // auto-advance: plain timer (does not depend on CSS animations); pauses on hover (mouse only) and in hidden tabs
  setInterval(()=>{const now=performance.now(),dt=now-lastT;lastT=now;if(paused||document.hidden)return;remaining-=dt;if(remaining<=0)go(cur+1)},100);
  if(matchMedia('(hover:hover)').matches){
    hero.addEventListener('mouseenter',()=>{paused=true;hero.classList.add('is-paused')});
    hero.addEventListener('mouseleave',()=>{paused=false;lastT=performance.now();hero.classList.remove('is-paused')});
  }
  const prev=$('#prev'),next=$('#next');
  if(prev)prev.onclick=()=>go(cur-1,1);
  if(next)next.onclick=()=>go(cur+1,1);
  // swipe
  let x0=null;
  hero.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
  hero.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)go(cur+(dx<0?1:-1),1);x0=null});
  // keyboard
  hero.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(cur+1,1);if(e.key==='ArrowLeft')go(cur-1,1)});
  // mouse parallax (desktop only)
  if(!reduce&&matchMedia('(hover:hover) and (min-width:981px)').matches){
    hero.addEventListener('mousemove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*2);hero.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*2)});
    hero.addEventListener('mouseleave',()=>{hero.style.setProperty('--mx',0);hero.style.setProperty('--my',0)});
  }
})();

// preselect service from services page links (index.html?need=payroll#contact)
(()=>{const m={accounting:'Accounting & bookkeeping',compliance:'Statutory compliance',payroll:'Payroll management',allied:'Allied services',reporting:'Management reporting'};const n=new URLSearchParams(location.search).get('need'),sel=document.querySelector('#form select[name=need]');if(n&&m[n]&&sel)sel.value=m[n]})();
