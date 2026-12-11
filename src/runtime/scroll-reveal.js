export function mountReveals(container) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || reducedMotion.matches) return;
  const pairedProjects = window.matchMedia('(min-width: 821px)');
  const pending = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || !pending.has(target)) continue;

      if (pairedProjects.matches && target.parentElement.matches('.project')) {
        target.parentElement.querySelectorAll(':scope > [data-reveal]').forEach(reveal);
      } else {
        reveal(target);
      }
    }
  }, { rootMargin: '0px 0px 12px 0px' });

  function reveal(target) {
    if (!pending.delete(target)) return;
    observer.unobserve(target);
    target.classList.remove('is-reveal-pending');
    if (!reducedMotion.matches && !target.matches(':focus-within')) {
      target.classList.add('is-revealing');
    }
  }

  for (const target of container.querySelectorAll('[data-reveal]')) {
    if (target.getBoundingClientRect().top >= window.innerHeight) {
      pending.add(target);
      target.classList.add('is-reveal-pending');
      observer.observe(target);
    }
  }

  function clearReveal(event) {
    if (event.animationName === 'scroll-reveal') event.target.classList.remove('is-revealing');
  }

  container.addEventListener('animationend', clearReveal);
  container.addEventListener('animationcancel', clearReveal);

  return () => {
    observer.disconnect();
    pending.forEach(target => target.classList.remove('is-reveal-pending'));
    container.removeEventListener('animationend', clearReveal);
    container.removeEventListener('animationcancel', clearReveal);
    container.querySelectorAll('.is-revealing').forEach(target => target.classList.remove('is-revealing'));
  };
}
