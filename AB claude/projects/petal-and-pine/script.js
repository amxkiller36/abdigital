const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  nav.classList.toggle('open');
  menuButton.textContent = nav.classList.contains('open') ? '✕' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.textContent = '☰';
}));

// Small drifting flower particles in the hero, with reduced-motion support.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const art = document.querySelector('.hero-art');
  const symbols = ['✿', '✽', '❀', '✧'];
  for (let i = 0; i < 9; i++) {
    const flower = document.createElement('span');
    flower.className = 'petal';
    flower.textContent = symbols[i % symbols.length];
    flower.style.left = `${8 + Math.random() * 82}%`;
    flower.style.top = `${8 + Math.random() * 78}%`;
    flower.style.fontSize = `${12 + Math.random() * 19}px`;
    flower.style.animationDelay = `${Math.random() * -6}s`;
    flower.style.opacity = `${0.35 + Math.random() * 0.5}`;
    art.appendChild(flower);
  }
}
