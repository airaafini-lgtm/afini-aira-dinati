function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Efek animasi sederhana pas scroll
window.addEventListener('scroll', function() {
  const elements = document.querySelectorAll('.section, .card');
  elements.forEach(el => {
    const pos = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (pos < windowHeight - 100) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
      el.style.transition = "all 0.6s ease";
    } else {
      el.style.opacity = 0;
      el.style.transform = "translateY(50px)";
    }
  });
});