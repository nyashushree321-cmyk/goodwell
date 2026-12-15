const $=s=>document.querySelector(s);
const burger=$('.burger'),menu=$('#menu');burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};menu.querySelectorAll('a').forEach(a=>a.onclick=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false)});
// form -> email
$('#form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),b=`Name: ${f.get('name')}\nPhone: ${f.get('phone')}\nEmail: ${f.get('email')}\nNeed: ${f.get('need')}\n\n${f.get('msg')}`;
location.href=`mailto:teamgoodwill878@gmail.com?subject=${encodeURIComponent('Enquiry from '+f.get('name'))}&body=${encodeURIComponent(b)}`;$('#fmsg').textContent='Opening your email app to send the enquiry. You can also call us on +91-88614 72538.'};
$('#yr').textContent=new Date().getFullYear();
// preselect service from services page links (index.html?need=payroll#contact)
(()=>{const m={accounting:'Accounting & bookkeeping',compliance:'Statutory compliance',payroll:'Payroll management',allied:'Allied services',reporting:'Management reporting'};const n=new URLSearchParams(location.search).get('need'),sel=document.querySelector('#form select[name=need]');if(n&&m[n]&&sel)sel.value=m[n]})();
