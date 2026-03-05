// script.js
(function() {
  // 1) SMOOTH SCROLL for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === "#" || href === "") return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // 2) INTERSECTION OBSERVER for fade-up sections
  const faders = document.querySelectorAll('.fade-up');
  const appearOptions = { threshold: 0.15, rootMargin: '0px 0px -40px 0px' };
  const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('appear');
      observer.unobserve(entry.target);
    });
  }, appearOptions);

  faders.forEach(fader => appearOnScroll.observe(fader));

  // 3) (Optional) Add a small enhancement: close mobile menu if it existed, 
  // but we keep it minimal. For demonstration, we log readiness.
  console.log('✨ Éclat studio – ready');
})();