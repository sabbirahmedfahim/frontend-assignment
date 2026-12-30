const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

function animate(selector, className) {
  document.querySelectorAll(selector).forEach((element) => {
    element.classList.add(className);
    observer.observe(element);
  });
}

animate('main .section h2, main .section p, .illustration, .stats > div, .marquee, footer .row > div', 'fade-up');
animate('.feature-card, .post', 'flip-in');
