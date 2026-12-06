(() => {
  const root = document.documentElement;
  const app = document.getElementById('app');
  requestAnimationFrame(() => {
    root.classList.remove('page-entering');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      app?.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 380, easing: 'ease-out'
      });
    }
  });
})();
