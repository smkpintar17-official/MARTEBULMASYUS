const navToggle=document.getElementById('navToggle');
const mainNav=document.getElementById('mainNav');
navToggle.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');navToggle.setAttribute('aria-expanded',String(open));navToggle.textContent=open?'×':'☰';});
mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mainNav.classList.remove('open');navToggle.setAttribute('aria-expanded','false');navToggle.textContent='☰';}));

document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{
  document.querySelectorAll('.tab').forEach(t=>{t.classList.remove('active');t.setAttribute('aria-selected','false');});
  tab.classList.add('active');tab.setAttribute('aria-selected','true');
  const filter=tab.dataset.filter;
  document.querySelectorAll('.menu-card').forEach(card=>{card.hidden=filter!=='all'&&card.dataset.category!==filter;});
}));

document.getElementById('year').textContent=new Date().getFullYear();
const modal=document.getElementById('promoModal');
const closeModal=()=>{modal.classList.remove('show');modal.setAttribute('aria-hidden','true');};
document.getElementById('modalClose').addEventListener('click',closeModal);
document.getElementById('modalLater').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
if(!sessionStorage.getItem('masYusPromoSeen')){
  window.setTimeout(()=>{modal.classList.add('show');modal.setAttribute('aria-hidden','false');sessionStorage.setItem('masYusPromoSeen','1');},3200);
}
