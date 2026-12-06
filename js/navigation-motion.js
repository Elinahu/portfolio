/* One fill-only transition for the homepage tiles and every navigation link. */
(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const siteRoot = new URL('../', document.currentScript.src);
  const routes = { home: 'index.html', about: 'html/about.html', portfolio: 'html/portfolio.html', visual: 'html/visual.html', computing: 'html/computing.html' };
  let transitionState;

  const openSection = async button => {
    if (document.body.classList.contains('is-transitioning')) return;
    const section = button.dataset.section;
    if (!routes[section]) return;
    document.body.classList.add('is-transitioning');
    const tile = button.querySelector('.landing-tile') || button;
    const nodes = [...new Set([tile, button.querySelector('.landing-interaction'), button.querySelector('.landing-breath')].filter(Boolean))];
    button.getAnimations({ subtree: true }).forEach(animation => {
      const time = animation.currentTime;
      animation.pause();
      if (time !== null) animation.currentTime = time;
    });
    const saved = nodes.map(node => ({ node, css: node.style.cssText, transform: getComputedStyle(node).transform }));
    const rect = tile.getBoundingClientRect();
    const style = getComputedStyle(tile);
    const matrix = new DOMMatrixReadOnly(style.transform);
    const angle = Math.atan2(matrix.b, matrix.a);
    const width = parseFloat(style.width), height = parseFloat(style.height);
    const scale = rect.width / (Math.abs(Math.cos(angle)) * width + Math.abs(Math.sin(angle)) * height);
    const radius = style.borderTopLeftRadius.endsWith('%')
      ? parseFloat(style.borderTopLeftRadius) * width / 100 : parseFloat(style.borderTopLeftRadius);
    const diffusion = window.portfolioDiffusion.create({
      x: rect.left + rect.width / 2, y: rect.top + rect.height / 2,
      width, height, scale, angle, radius,
      border: parseFloat(style.borderTopWidth), color: style.backgroundColor,
      // White Home ink resolves into the existing cream homepage background.
      targetChannels: section === 'home' ? [247, 244, 229] : undefined
    });
    saved.forEach(({ node, transform }) => {
      node.style.transition = 'none';
      node.style.animation = 'none';
      node.style.transform = transform;
    });
    document.body.append(diffusion.element);
    const decoration = button.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: reducedMotion.matches ? 0 : 90, fill: 'forwards'
    });
    transitionState = { diffusion, decoration, saved };
    button.dispatchEvent(new CustomEvent('portfolio:section-select', { bubbles: true, detail: { section } }));
    const target = new URL(routes[section], siteRoot);
    try {
      sessionStorage.setItem('portfolio:nav-from', JSON.stringify({
        path: target.pathname,
        section: document.querySelector('.section-nav-link[aria-current="page"]')?.dataset.section || 'home',
        time: Date.now()
      }));
      sessionStorage.setItem('portfolio:page-entry', JSON.stringify({
        path: target.pathname, color: diffusion.finalColor, time: Date.now()
      }));
    } catch { /* Each destination also declares its matching base background. */ }
    await diffusion.play(reducedMotion.matches ? 0 : 450);
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    location.assign(target.href);
  };

  document.querySelectorAll('.landing-link[data-section], .section-nav-link[data-section]').forEach(button => {
    button.addEventListener('click', event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      void openSection(button);
    });
  });

  window.addEventListener('pageshow', event => {
    if (!event.persisted || !transitionState) return;
    transitionState.diffusion.cancel();
    transitionState.decoration.cancel();
    transitionState.saved.forEach(({ node, css }) => { node.style.cssText = css; });
    transitionState = undefined;
    document.body.classList.remove('is-transitioning');
    document.querySelectorAll('.landing-link').forEach(button => button.dispatchEvent(new Event('portfolio:reset')));
  });
})();
