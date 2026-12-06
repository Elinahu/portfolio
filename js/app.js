(() => {
  const data = window.portfolioContent;
  const page = document.body.dataset.page;
  const assetPath = value => (page === 'home' ? '' : '../') + value;
  const escapeText = value => String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
  const star = '<span class="star" aria-hidden="true">✦</span>';
  const modules = [
    { key: 'about', name: 'About Me', description: 'Statement & experience' },
    { key: 'portfolio', name: 'Portfolio', description: 'Four selected projects' },
    { key: 'visual', name: '3D & Visual', description: 'Modeling & materials' },
    { key: 'computing', name: 'Computing', description: 'Mini programs & frontend' }
  ];

  const currentSection = page === 'project' ? 'portfolio' : page;
  const navigation = [{ key: 'home', name: 'Home' }, ...modules];
  let previousSection = null;
  try {
    const entry = JSON.parse(sessionStorage.getItem('portfolio:nav-from'));
    if (entry && entry.path === location.pathname && Date.now() - entry.time < 30000) {
      previousSection = entry.section;
      sessionStorage.removeItem('portfolio:nav-from');
    }
  } catch { /* Direct visits can unfold the current title from a small tile. */ }
  const activeProject = page === 'project'
    ? data.projects.find(project => project.id === document.body.dataset.project) : null;
  const navLabel = (key, name) => key === currentSection
    ? `<h1 class="section-nav-label${activeProject && activeProject.title.length > 12 ? ' project-nav-title' : ''}">${escapeText(activeProject?.title || name)}</h1>`
    : `<span class="section-nav-label">${escapeText(name)}</span>`;
  const header = `
    <header class="site-header">
      <nav class="section-nav" aria-label="Main navigation">
        ${navigation.map(({ key, name }) => `
          <a class="section-nav-link nav-${key}${key === previousSection ? ' is-nav-title' : ''}" data-section="${key}" href="${key === 'home' ? '../index' : key}.html"${key === currentSection ? ' aria-current="page"' : ''}>${navLabel(key, name)}</a>`).join('')}
      </nav>
    </header>`;

  const portrait = `
    <figure class="portrait-card">
      <div class="portrait-image">
        <img src="${assetPath('assets/portrait-photo.png')}" alt="Elina Zhang portrait" width="978" height="946">
      </div>
      <figcaption><strong>${escapeText(data.name)}</strong></figcaption>
    </figure>`;

  const title = (_name, description = '') => description
    ? `<p class="page-description">${description}</p>` : '';

  const heading = name => `<h2 class="section-heading">${star}${name}</h2>`;

  const home = () => `
    <main id="main" class="landing-main">
      <section class="landing-profile" aria-labelledby="profile-title">
        <figure class="landing-portrait">
          <img src="${assetPath('assets/portrait-photo.png')}" alt="Elina Zhang portrait" width="978" height="946">
        </figure>
        <div class="landing-intro">
          <h1 id="profile-title">${escapeText(data.homeProfile.greeting)}</h1>
          <p class="landing-gpa">GPA ${escapeText(data.homeProfile.gpa)}</p>
          <div class="landing-education">
            <p class="landing-university">${escapeText(data.homeProfile.university)}</p>
            <p>${escapeText(data.homeProfile.major)}</p>
            <p>${escapeText(data.homeProfile.degree)} / <span class="landing-period">${escapeText(data.homeProfile.period)}</span></p>
          </div>
        </div>
      </section>
      <nav class="landing-sections" aria-label="Explore my portfolio">
        ${modules.map(({ key, name }, index) => `
          <button class="landing-link tile-${key}" type="button" data-section="${key}" style="--breath-delay: -${index * 1.1}s">
            <span class="landing-interaction">
              <span class="landing-breath">
                <span class="landing-tile"><span class="landing-tile-label">${name}</span></span>
              </span>
            </span>
          </button>`).join('')}
      </nav>
    </main>`;

  const about = () => `
    <main id="main">
      ${title('About Me')}
      <div class="about-layout">
        <aside>${portrait}</aside>
        <div class="about-content">
          <section>
            ${heading('Personal statement')}
            <p class="statement-lead">${escapeText(data.introduction)}</p>
            <p class="statement-copy">${escapeText(data.statement)}</p>
          </section>
          <section>
            ${heading('Experience')}
            <div class="experience-grid">
              ${data.experience.map(item => `
                <article class="experience-entry">
                  <h3>${escapeText(item.year)} / ${escapeText(item.role)}</h3>
                  <p>${escapeText(item.detail)}</p>
                </article>`).join('')}
            </div>
          </section>
        </div>
      </div>
    </main>`;

  const cover = project => `
    <div class="project-cover">
      <img src="${escapeText(assetPath(project.cover))}" alt="${escapeText(project.title)} cover" width="1602" height="600" loading="lazy">
    </div>`;

  const portfolio = () => `
    <main id="main">
      ${title('Selected projects')}
      <div class="project-grid">
        ${data.projects.map(project => `
          <a class="project-card" href="project-${project.id}.html">
            ${cover(project)}
            <div class="project-caption">
              <h2>${escapeText(project.title)}</h2>
              <p>${escapeText(project.subtitle)}</p>
            </div>
          </a>`).join('')}
      </div>
    </main>`;

  const hoverReveal = (title, software) => `
    <figcaption class="hover-reveal-panel">
      <h3>${escapeText(title)}</h3>
      <p class="hover-reveal-software">${escapeText(software)}</p>
    </figcaption>`;

  const studyImage = (study, stage, label) => {
    const asset = study[stage];
    const caption = `${study.title} — ${label}`;
    const software = stage === 'wireframe' ? 'Maya' : 'Adobe Substance 3D Painter';
    return `
      <div class="model-stage hover-reveal-card" tabindex="0" role="group" aria-label="${escapeText(caption)} · ${escapeText(software)}">
        <figure class="model-image hover-reveal-media">
          <img src="${escapeText(assetPath(asset.image))}" alt="${escapeText(caption)}" width="${asset.width}" height="${asset.height}" loading="lazy">
          ${hoverReveal(study.title, software)}
        </figure>
      </div>`;
  };

  const visual = () => `
    <main id="main" class="visual-studies">
      ${data.visualStudies.map(study => `
        <section class="model-study" aria-label="${escapeText(study.title)}">
          <div class="model-pair">
            ${studyImage(study, 'wireframe', 'White model / wireframe')}
            ${studyImage(study, 'render', 'Materials / render')}
          </div>
        </section>`).join('')}
    </main>`;

  const computingScreen = (project, screen) => `
    <svg class="computing-screen-art" viewBox="${screen.x} ${screen.y} ${screen.width} ${screen.height}" width="${screen.width}" height="${screen.height}" role="img" aria-label="${escapeText(screen.title)}" xmlns="http://www.w3.org/2000/svg">
      <svg x="${screen.x}" y="${screen.y}" width="${screen.width}" height="${screen.height}" viewBox="${screen.x} ${screen.y} ${screen.width} ${screen.height}" overflow="hidden">
        <image href="${escapeText(assetPath(project.flowchart.image))}" x="0" y="0" width="${project.flowchart.width}" height="${project.flowchart.height}" />
      </svg>
    </svg>`;

  const computingConnections = project => {
    const screens = new Map(project.screens.map(screen => [screen.id, screen]));
    return project.connections.map((connection, index) => {
      const source = screens.get(connection.from);
      const target = screens.get(connection.to);
      const sx = source.x + source.width * connection.at[0];
      const sy = source.y + source.height * connection.at[1] + 100;
      const centerX = target.x + target.width / 2;
      const centerY = target.y + target.height / 2 + 100;
      const horizontal = Math.abs(centerX - sx) > Math.abs(centerY - sy) * .85;
      const lane = (index % 5 - 2) * 16;
      let tx, ty, c1x, c1y, c2x, c2y;
      if (horizontal) {
        const direction = centerX >= sx ? 1 : -1;
        tx = direction > 0 ? target.x : target.x + target.width;
        ty = centerY + lane;
        const bend = Math.max(90, Math.min(600, Math.abs(tx - sx) * .45 + Math.abs(ty - sy) * .15));
        c1x = sx + direction * bend; c1y = sy;
        c2x = tx - direction * bend; c2y = ty;
      } else {
        const direction = centerY >= sy ? 1 : -1;
        tx = centerX + lane;
        ty = direction > 0 ? target.y + 100 : target.y + target.height + 100;
        const bend = Math.max(90, Math.min(650, Math.abs(ty - sy) * .45));
        c1x = sx; c1y = sy + direction * bend;
        c2x = tx; c2y = ty - direction * bend;
      }
      const label = `${source.title} → ${target.title}: ${connection.action}`;
      return `<g data-connection="${connection.from}:${connection.to}"><title>${escapeText(label)}</title><path d="M ${sx} ${sy} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${tx} ${ty}" marker-end="url(#computing-connection-arrow)"/><circle cx="${sx}" cy="${sy}" r="8"/></g>`;
    }).join('');
  };

  const computing = () => {
    const project = data.computingProject;
    return `
      <main id="main" class="computing-case">
        <section class="computing-introduction" aria-labelledby="computing-project-title">
          <div class="computing-project-heading">
            <h2 id="computing-project-title">${escapeText(project.title)}</h2>
            <p class="computing-project-role">${escapeText(project.role)}</p>
            <p class="computing-project-period">${escapeText(project.period)}</p>
          </div>
          <ul class="computing-details">
            <li><strong>Project description:</strong> ${escapeText(project.overview)}</li>
            <li><strong>Technologies:</strong> ${project.technologies.map(escapeText).join(', ')}</li>
            <li><strong>Problems solved:</strong> ${project.workflow.map((step, index) => `<span>${index + 1}) ${escapeText(step.description)}</span>`).join(' ')}</li>
          </ul>
        </section>
        <section class="computing-screens" aria-label="Individual interface designs">
          <div class="computing-interaction-toolbar">
            <button class="computing-interaction-toggle" type="button" aria-pressed="false" aria-controls="computing-interaction-lines">Show interactions</button>
          </div>
          <div class="computing-screen-scroll" tabindex="0" role="region" aria-label="Interface design board">
          <div class="computing-screen-atlas" style="aspect-ratio: ${project.flowchart.width} / ${project.flowchart.height + 100}">
          ${[...project.screens].sort((a, b) => a.y - b.y || a.x - b.x).map(screen => `
            <figure class="computing-screen-preview${screen.kind === 'component' ? ' is-ui-component' : ''}" data-computing-screen="${screen.id}" title="${escapeText(screen.title)}" style="left:${screen.x / project.flowchart.width * 100}%;top:${(screen.y + 100) / (project.flowchart.height + 100) * 100}%;width:${screen.width / project.flowchart.width * 100}%">
              ${computingScreen(project, screen)}
              ${screen.caption === false ? '' : `<figcaption class="computing-screen-caption">${escapeText(screen.title)}</figcaption>`}
            </figure>`).join('')}
            <svg class="computing-interaction-lines" id="computing-interaction-lines" viewBox="0 0 ${project.flowchart.width} ${project.flowchart.height + 100}" role="img" aria-label="Prototype interaction connections" aria-hidden="true" hidden xmlns="http://www.w3.org/2000/svg">
              <defs><marker id="computing-connection-arrow" viewBox="0 0 20 20" refX="18" refY="10" markerWidth="22" markerHeight="22" markerUnits="userSpaceOnUse" orient="auto"><path d="M 1 1 L 19 10 L 1 19 Z"/></marker></defs>
              ${computingConnections(project)}
            </svg>
          </div>
          </div>
        </section>
      </main>`;
  };

  const projectPage = () => {
    const project = data.projects.find(item => item.id === document.body.dataset.project) || data.projects[0];
    const next = data.projects[(data.projects.indexOf(project) + 1) % data.projects.length];
    return `
      <main id="main" class="project-document">
        <div class="project-toolbar">
          <a class="open-pdf" href="${escapeText(assetPath(project.pdf))}" target="_blank" rel="noopener">Open PDF</a>
          <div class="reader-controls" role="group" aria-label="Presentation zoom">
            <button type="button" data-zoom="out" aria-label="Zoom out">−</button>
            <output class="reader-zoom" aria-live="polite">100%</output>
            <button type="button" data-zoom="in" aria-label="Zoom in">+</button>
            <button type="button" data-zoom="fit">Fit width</button>
          </div>
        </div>
        <div class="project-reader" tabindex="0" aria-label="${escapeText(project.title)} presentation; scroll to read, or zoom for details">
          <div class="project-canvas">
            ${project.pages.map((sheet, index) => `
              <figure class="project-sheet" id="presentation-page-${index + 1}">
                <img src="${escapeText(assetPath(sheet.image))}" alt="${escapeText(project.title)} — full project presentation" width="${sheet.width}" height="${sheet.height}"${index ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async">
                ${sheet.links.map(link => `<a class="pdf-link-hotspot" href="${escapeText(link.href)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeText(link.label)}" title="${escapeText(link.label)}" style="left:${link.left}%;top:${link.top}%;width:${link.width}%;height:${link.height}%"></a>`).join('')}
              </figure>`).join('')}
          </div>
        </div>
        <nav class="project-navigation" aria-label="Project navigation">
          <a class="project-page-button" href="portfolio.html">All projects</a>
          <a class="project-page-button next-project-button" href="project-${next.id}.html" aria-label="Next project: ${escapeText(next.title)}" title="${escapeText(next.title)}">Next</a>
        </nav>
      </main>`;
  };

  const views = { home, about, portfolio, visual, computing, project: projectPage };
  document.getElementById('app').innerHTML = `<div class="site-shell">${page === 'home' ? '' : header}${views[page]()}</div>`;

  const sectionNavigation = document.querySelector('.section-nav');
  if (sectionNavigation) {
    // Establish the previous route's geometry, then exchange the two widths
    // together. Their sum stays constant throughout a page-to-page change.
    void sectionNavigation.offsetWidth;
    const selectCurrent = () => sectionNavigation.querySelectorAll('.section-nav-link').forEach(link =>
      link.classList.toggle('is-nav-title', link.getAttribute('aria-current') === 'page'));
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) selectCurrent();
    else requestAnimationFrame(() => requestAnimationFrame(selectCurrent));
  }

  const interactionToggle = document.querySelector('.computing-interaction-toggle');
  const interactionLines = document.querySelector('.computing-interaction-lines');
  if (interactionToggle && interactionLines) {
    interactionToggle.addEventListener('click', () => {
      const visible = interactionToggle.getAttribute('aria-pressed') !== 'true';
      interactionToggle.setAttribute('aria-pressed', String(visible));
      interactionToggle.textContent = visible ? 'Hide interactions' : 'Show interactions';
      interactionLines.toggleAttribute('hidden', !visible);
      interactionLines.setAttribute('aria-hidden', String(!visible));
    });
  }

  const reader = document.querySelector('.project-reader');
  if (reader) {
    const canvas = reader.querySelector('.project-canvas');
    const output = document.querySelector('.reader-zoom');
    let zoom = 100;
    const setZoom = value => {
      const oldZoom = zoom;
      const maxZoom = reader.clientWidth < 700 ? 600 : 300;
      zoom = Math.max(100, Math.min(maxZoom, value));
      const center = reader.scrollLeft + reader.clientWidth / 2;
      canvas.style.width = zoom + '%';
      reader.scrollLeft = Math.max(0, center * zoom / oldZoom - reader.clientWidth / 2);
      output.value = zoom + '%';
      document.querySelector('[data-zoom="out"]').disabled = zoom === 100;
      document.querySelector('[data-zoom="in"]').disabled = zoom === maxZoom;
    };
    document.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click', () => {
      setZoom(button.dataset.zoom === 'fit' ? 100 : zoom + (button.dataset.zoom === 'in' ? 25 : -25));
    }));
    reader.addEventListener('keydown', event => {
      if (event.target !== reader || event.ctrlKey || event.metaKey || event.altKey) return;
      if (['+', '=', '-', '0'].includes(event.key)) {
        event.preventDefault();
        setZoom(event.key === '0' ? 100 : zoom + (event.key === '-' ? -25 : 25));
      }
    });
    setZoom(100);
  }

})();
