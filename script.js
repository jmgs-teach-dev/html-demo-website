// script.js - menu toggles and active link handling
document.addEventListener('DOMContentLoaded', ()=> {
  // toggle sections
  document.querySelectorAll('.toggle').forEach(t => {
    t.addEventListener('click', ()=> {
      const target = t.nextElementSibling;
      target.classList.toggle('open');
    });
  });

  // show active link based on location
  const links = document.querySelectorAll('nav a.link');
  links.forEach(a => {
    if (a.getAttribute('href') === location.pathname.split('/').pop() || (a.getAttribute('href') === 'index.html' && (location.pathname.endsWith('/')||location.pathname.endsWith('index.html')))) {
      a.style.fontWeight = '800';
      a.style.color = 'var(--accent)';
    }
  });
});
