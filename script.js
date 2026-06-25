const els = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('show');
    }
  });
}, { threshold: 0.15 });

els.forEach((el) => obs.observe(el));

document.querySelectorAll('header nav a').forEach((a) => {
  a.addEventListener('click', () => {
    document.querySelectorAll('header nav a').forEach((x) => (x.style.color = ''));
    a.style.color = '#F5F4F0';
  });
});
