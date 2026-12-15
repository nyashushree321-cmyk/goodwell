const D=[
["Accounting & bookkeeping","Your numbers recorded daily and reconciled, so the books are always ready to review.",["Day-by-day recording of financial transactions","Bank and ledger reconciliations","Accounts payable and receivable","Monthly MIS reports","Financial statements"]],
["Statutory compliance","Every registration, return and notice handled against a calendar built for your business.",["GST registration, returns and annual filings","TDS computation, payments, returns, Form 16/16A","Income tax returns and advance tax","Professional tax registrations and returns","ROC/MCA annual filings","MSME registrations","Shops & Establishment registrations","EPF and ESIC registrations and returns","Responses to departmental notices"]],
["Payroll management","Salaries paid correctly and on time, with the deductions and returns taken care of.",["Monthly salary processing","Payslips","PF, ESI and payments","Relevant returns","Employee tax declarations","Full and final settlements"]],
["Management reporting","Clear reports that show where the business stands and where it is heading.",["Monthly and annual MIS","Cash flow statements","Monthly comparison of revenue and expenses"]],
["Allied services","Support for the milestones that sit around your day-to-day finance work.",["Audit support","Annual returns","Company and business registrations","Start-up India registrations","Budgeting and advisory","Other services on request"]]];
const $=s=>document.querySelector(s),panel=$('#panel');
function show(i,anim){const[t,d,l]=D[i];panel.innerHTML=`<h3>${t}</h3><p>${d}</p><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul>`;if(anim){panel.classList.remove('swap');void panel.offsetWidth;panel.classList.add('swap')}}
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');show(+b.dataset.i,1)});show(0);
// nav
const burger=$('.burger'),menu=$('#menu');burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};menu.querySelectorAll('a').forEach(a=>a.onclick=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false)});
// industries marquee
const ind=["Startups & technology","Foreign entities","Manufacturing & trading","Retail & e-commerce","Professional services","Consultancies","Healthcare","Education","Hospitality","Service organisations"];
$('#track').innerHTML=[...ind,...ind].map(x=>`<span>${x}</span>`).join('');
// hero calendar: one orchestrated moment
const due={7:"TDS payment",11:"GSTR-1",15:"PF & ESI",20:"GSTR-3B & professional tax",30:"Month-end MIS"},g=$('#calGrid');
for(let d=1;d<=30;d++)g.insertAdjacentHTML('beforeend',`<i data-d="${d}" class="${due[d]?'due':''}">${d}</i>`);
$('#calList').innerHTML=Object.entries(due).map(([d,n])=>`<li data-d="${d}">${n}, ${d}th</li>`).join('');
const keys=Object.keys(due),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function tick(n){const d=keys[n];g.querySelector(`[data-d="${d}"]`).classList.add('ok');$(`#calList [data-d="${d}"]`).classList.add('ok');if(n===keys.length-1){const s=$('#calStatus');s.textContent='All filed on time';s.classList.add('done')}}
keys.forEach((_,n)=>reduce?tick(n):setTimeout(()=>tick(n),900+n*750));
// process line
const steps=$('#steps'),li=[...steps.children];
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();li.forEach((x,i)=>setTimeout(()=>{x.classList.add('on');steps.style.setProperty('--p',(i+1)/li.length)},reduce?0:i*450))},{threshold:.35}).observe(steps);
// form -> email
$('#form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),b=`Name: ${f.get('name')}\nPhone: ${f.get('phone')}\nEmail: ${f.get('email')}\nNeed: ${f.get('need')}\n\n${f.get('msg')}`;
location.href=`mailto:teamgoodwill878@gmail.com?subject=${encodeURIComponent('Enquiry from '+f.get('name'))}&body=${encodeURIComponent(b)}`;$('#fmsg').textContent='Opening your email app to send the enquiry. You can also call us on +91-88614 72538.'};
$('#yr').textContent=new Date().getFullYear();

// hero slider
const sl=[...document.querySelectorAll('.hs2 .slide')],dots=$('#dots');let cur=0,timer;
sl.forEach((_,i)=>{const d=document.createElement('i');d.onclick=()=>go(i,1);dots.append(d)});
function go(i,user){cur=(i+sl.length)%sl.length;sl.forEach((s,k)=>s.classList.toggle('on',k===cur));[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===cur));if(user)auto()}
function auto(){clearInterval(timer);if(!reduce)timer=setInterval(()=>go(cur+1),7000)}
$('#prev').onclick=()=>go(cur-1,1);$('#next').onclick=()=>go(cur+1,1);go(0);auto();
