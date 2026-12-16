const toggle=document.querySelector('#toggle'),nav=document.querySelector('nav');
function menu(open){nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open);toggle.textContent=open?'Fermer':'Menu'}
toggle.onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const choices=document.querySelectorAll('.filters button');
choices.forEach((btn,i)=>btn.onclick=()=>{choices.forEach(b=>b.setAttribute('aria-pressed',b===btn));document.querySelectorAll('.card').forEach(a=>a.hidden=!!i&&a.dataset.type!==btn.textContent)});
const form=document.querySelector('form');
if(form)form.onsubmit=e=>{e.preventDefault();const f=new FormData(form);location.href='mailto:nxaceonly@gmail.com?subject='+encodeURIComponent('ELYX STUDIO — '+f.get('objet'))+'&body='+encodeURIComponent(f.get('message')+'\n\n'+f.get('nom'))};