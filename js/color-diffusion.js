/* A single filled SVG contour; no scaled tile, circle reveal, or blur. */
window.portfolioDiffusion = (() => {
  const count = 128;
  const tau = Math.PI * 2;

  const contourPath = points => {
    const point = index => points[(index + count) % count];
    const format = value => value.toFixed(3);
    let path = `M${format(points[0].x)},${format(points[0].y)}`;
    for (let index = 0; index < count; index++) {
      const [a, b, c, d] = [point(index - 1), point(index), point(index + 1), point(index + 2)];
      path += `C${format(b.x + (c.x - a.x) / 6)},${format(b.y + (c.y - a.y) / 6)} ${format(c.x - (d.x - b.x) / 6)},${format(c.y - (d.y - b.y) / 6)} ${format(c.x)},${format(c.y)}`;
    }
    return `${path}Z`;
  };

  // Exact ray intersection with the inside edge of the rounded border.
  const roundedRadius = (theta, halfWidth, halfHeight, corner) => {
    const x = Math.abs(Math.cos(theta));
    const y = Math.abs(Math.sin(theta));
    const edge = Math.min(halfWidth / Math.max(x, 1e-9), halfHeight / Math.max(y, 1e-9));
    if (x * edge <= halfWidth - corner || y * edge <= halfHeight - corner) return edge;
    const cx = halfWidth - corner;
    const cy = halfHeight - corner;
    const dot = x * cx + y * cy;
    return dot + Math.sqrt(Math.max(0, dot * dot - cx * cx - cy * cy + corner * corner));
  };

  const create = snapshot => {
    const { x, y, width, height, scale, angle, border, radius, color } = snapshot;
    const viewportWidth = innerWidth;
    const viewportHeight = innerHeight;
    const channels = color.match(/[\d.]+/g).slice(0, 3).map(Number);
    const target = snapshot.targetChannels || channels.map(value => Math.round(value + (255 - value) * 0.16));
    const finalColor = `rgb(${target.join(', ')})`;
    const halfWidth = (width / 2 - border) * scale;
    const halfHeight = (height / 2 - border) * scale;
    const corner = Math.max(0, Math.min(radius - border, width / 2 - border, height / 2 - border)) * scale;
    const directions = Array.from({ length: count }, (_, index) => {
      const theta = index * tau / count;
      return {
        cos: Math.cos(theta), sin: Math.sin(theta),
        initial: roundedRadius(theta - angle, halfWidth, halfHeight, corner),
        // Smooth, asymmetric directional speeds weaken the original geometry.
        // They stay positive and fixed, so no part of the boundary moves back.
        speed: 1 + 0.085 * Math.sin(theta * 3 + angle + 0.7)
          + 0.045 * Math.cos(theta * 5 - 0.4) + 0.025 * Math.sin(theta * 2 + 1.1)
      };
    });
    const farthest = Math.max(...[[0, 0], [viewportWidth, 0], [0, viewportHeight], [viewportWidth, viewportHeight]]
      .map(([cx, cy]) => Math.hypot(cx - x, cy - y)));
    const travel = (farthest + 64) / Math.min(...directions.map(direction => direction.speed));
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.classList.add('color-diffusion');
    svg.setAttribute('viewBox', `0 0 ${viewportWidth} ${viewportHeight}`);
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('stroke', 'none');
    svg.append(path);

    const draw = progress => {
      const growth = progress * progress * (3 - 2 * progress);
      const points = directions.map(direction => {
        const distance = direction.initial + travel * growth * direction.speed;
        return { x: x + direction.cos * distance, y: y + direction.sin * distance };
      });
      path.setAttribute('d', contourPath(points));
      path.setAttribute('fill', `rgb(${channels.map((value, index) =>
        value + (target[index] - value) * growth).join(', ')})`);
    };
    draw(0);
    let frame;
    return {
      element: svg,
      finalColor,
      play(duration = 450) {
        const started = performance.now();
        return new Promise(resolve => {
          const tick = now => {
            const progress = duration ? Math.min(1, (now - started) / duration) : 1;
            draw(progress);
            if (progress < 1) frame = requestAnimationFrame(tick);
            else resolve();
          };
          frame = requestAnimationFrame(tick);
        });
      },
      cancel() { cancelAnimationFrame(frame); svg.remove(); }
    };
  };
  return { create };
})();
