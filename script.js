// Stagger the letter reveal on the hero title.
(function revealTitle() {
  const title = document.querySelector('.hero-title');
  if (!title) return;
  const letters = title.querySelectorAll('.letter');
  letters.forEach((letter, i) => {
    letter.style.animationDelay = `${i * 55}ms`;
  });
  // Slight delay so fonts have a chance to load first.
  requestAnimationFrame(() => {
    setTimeout(() => title.classList.add('revealed'), 120);
  });
})();

// Fade + rise sections into view as the user scrolls.
(function scrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || targets.length === 0) {
    targets.forEach((el) => el.classList.add('in-view'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  targets.forEach((el) => observer.observe(el));
})();
