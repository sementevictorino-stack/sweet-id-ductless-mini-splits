// Floating CTA stays visible
// Simple form handler (no backend)
document.querySelector('.estimate-form').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thank you! Your request for a free estimate has been received. We will contact you soon.');
});

// Smooth scroll for menu links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
    }
  });
});
