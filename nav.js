{
const btn=document.querySelector('.menu'),nav=document.getElementById('meny');
if(btn&&nav){
 const set=open=>{nav.classList.toggle('open',open);btn.setAttribute('aria-expanded',open)};
 btn.addEventListener('click',()=>set(!nav.classList.contains('open')));
 nav.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){set(false);btn.focus()}});
 document.addEventListener('click',e=>{if(!e.target.closest('header'))set(false)});
}
}
