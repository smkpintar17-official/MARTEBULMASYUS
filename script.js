const year = document.getElementById('year');
year.textContent = new Date().getFullYear();
const modal = document.getElementById('posterModal');
const closePoster = () => { modal.classList.remove('show'); document.body.style.overflow = ''; sessionStorage.setItem('masYusPosterSeen','1'); };
if (!sessionStorage.getItem('masYusPosterSeen')) setTimeout(() => { modal.classList.add('show'); document.body.style.overflow = 'hidden'; }, 650);
document.querySelector('.poster-close').addEventListener('click', closePoster);
document.querySelector('.poster-dismiss').addEventListener('click', closePoster);
modal.querySelector('.poster-backdrop').addEventListener('click', closePoster);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('show')) closePoster(); });
const tabs = document.querySelectorAll('.tab');
const cards = document.querySelectorAll('.menu-card');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => t.classList.remove('active')); tab.classList.add('active');
  cards.forEach(card => { card.hidden = tab.dataset.filter !== 'all' && card.dataset.category !== tab.dataset.filter; });
}));
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
