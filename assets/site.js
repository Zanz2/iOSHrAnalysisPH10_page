// Fades sections in as they scroll into view, and closes the language menu on an outside click.
(() => {
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const seen = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) { entry.target.classList.add('in'); seen.unobserve(entry.target); }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((el) => seen.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }
  document.addEventListener('click', (event) => {
    document.querySelectorAll('details.lang[open]').forEach((menu) => {
      if (!menu.contains(event.target)) menu.removeAttribute('open');
    });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') document.querySelectorAll('details.lang[open]').forEach((menu) => menu.removeAttribute('open'));
  });
})();
