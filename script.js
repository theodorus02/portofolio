const reveals = document.querySelectorAll('.reveal');

window.addEventListener('scroll', () => {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
      el.classList.add('active');
    }
  });
});
const toggle = document.getElementById('themeToggle');

// Load theme tersimpan
if(localStorage.getItem('theme') === 'light'){
  document.body.classList.add('light');
  toggle.textContent = '☀️';
}

toggle.addEventListener('click', () => {
  document.body.classList.toggle('light');

  if(document.body.classList.contains('light')){
    localStorage.setItem('theme', 'light');
    toggle.textContent = '☀️';
  } else {
    localStorage.setItem('theme', 'dark');
    toggle.textContent = '🌙';
  }
});
const sections = document.querySelectorAll('.section, .hero, .cta-section');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('active');
    }
  });
},{ threshold: 0.2 });

sections.forEach(sec => sectionObserver.observe(sec));
