/* Homepage breathing and hover; page navigation is shared separately. */
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 250;
  document.querySelectorAll('.landing-link[data-section]').forEach(button => {
    const interaction = button.querySelector('.landing-interaction');
    const breath = button.querySelector('.landing-breath');
    let hovered = false;
    let focused = false;
    let returnTimer;
    let returning = false;

    const breathingAnimation = () => breath.getAnimations().find(animation =>
      animation.animationName === 'section-breathe');

    const freezeBreathing = () => {
      breathingAnimation()?.pause();
      const transform = getComputedStyle(breath).transform;
      return transform === 'none' ? 1 : new DOMMatrixReadOnly(transform).a;
    };

    const resumeFromRest = () => {
      if (document.body.classList.contains('is-transitioning')) return;
      clearTimeout(returnTimer);
      returning = false;
      // Reset both layers in the same frame: their product stays exactly 1.
      button.classList.add('is-resetting');
      const animation = breathingAnimation();
      if (animation) {
        const timing = animation.effect.getTiming();
        animation.currentTime = Number(timing.duration) + timing.delay;
      }
      interaction.style.setProperty('--interaction-scale', '1');
      void interaction.offsetWidth;
      button.classList.remove('is-resetting', 'is-returning');
      animation?.play();
    };

    const update = () => {
      if (document.body.classList.contains('is-transitioning')) return;
      clearTimeout(returnTimer);
      const engaged = hovered || focused;
      button.classList.toggle('is-engaged', engaged);
      if (engaged) {
        returning = false;
        button.classList.remove('is-returning');
        const baseScale = freezeBreathing();
        // Compensate for the paused inner scale so hover reaches exactly 1.12.
        interaction.style.setProperty('--interaction-scale', String(1.12 / baseScale));
      } else {
        const baseScale = freezeBreathing();
        returning = true;
        button.classList.add('is-returning');
        interaction.style.setProperty('--interaction-scale', String(1 / baseScale));
        if (reducedMotion.matches) resumeFromRest();
        else returnTimer = setTimeout(resumeFromRest, duration + 60);
      }
    };

    interaction.addEventListener('transitionend', event => {
      if (returning && event.target === interaction && event.propertyName === 'transform') {
        resumeFromRest();
      }
    });

    button.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return;
      hovered = true;
      update();
    });
    button.addEventListener('pointerleave', () => {
      hovered = false;
      update();
    });
    window.addEventListener('blur', () => {
      hovered = focused = false;
      update();
    });
    button.addEventListener('focus', () => {
      focused = button.matches(':focus-visible');
      if (focused) update();
    });
    button.addEventListener('blur', () => {
      focused = false;
      update();
    });
    button.addEventListener('portfolio:reset', () => {
      hovered = focused = false;
      button.classList.remove('is-engaged');
      clearTimeout(returnTimer);
      resumeFromRest();
    });
    reducedMotion.addEventListener('change', () => {
      if (hovered || focused) update();
      else if (returning) resumeFromRest();
    });
  });
})();
