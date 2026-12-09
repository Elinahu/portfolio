# Personal portfolio — framework preview

A dependency-free, responsive, multi-page website for an overseas study application. The homepage follows the supplied sketch: a portrait on the left, an introduction on the right, and four yellow, coral, purple, and orange section buttons underneath, on the original cream background.

## Preview

Run `npm start` (or `node scripts/server.js`) and open http://127.0.0.1:4173. Stop with Ctrl+C. There are no packages to install. The HTML files can also be opened directly.

## Folder structure

```text
index.html          Homepage and GitHub Pages entry
html/               About, Portfolio, 3D, Computing, and project HTML pages
js/                 Shared content, rendering, and interaction scripts
css/                Shared and homepage styles
assets/             Images, original PDFs, SVGs, and fonts
scripts/server.js   Local preview server
package.json        Preview commands
.nojekyll           Static GitHub Pages publishing
```

Keep `index.html` at the repository root. Upload it together with `html/`, `js/`, `css/`, `assets/`, and `.nojekyll`, preserving their names and structure. The `outside/` publishing checkout, `tmp/` working files, and `v0.1/` archive are not needed to run the current website. No build step is required. Open `index.html` to start browsing; subpage URLs now use `html/`.

## Pages

- `index.html`: portrait, introduction, and four module entries
- `html/about.html`: portrait, personal statement, and experience
- `html/portfolio.html`: four real project covers from the first-page header artwork of the supplied PDFs
- `html/project-01.html` through `html/project-04.html`: complete scrolling presentations, zoom controls, preserved hyperlinks, and original PDF access
- `html/visual.html`: four compact framed pairs (Dual Blades, Robot, Sword, House), wireframe on the left and material/render on the right
- `html/computing.html`: mini-program design, prototype, and frontend structure

## Editing

Update profile and project titles in `js/content.js`. The supplied portrait is saved as `assets/portrait-photo.png` and used on the homepage and About page. `js/app.js` contains the page sections; `css/styles.css` controls the shared visual system; `css/home.css` contains the homepage layout.

## GitHub Pages

All public page and asset paths work at a user-site root or under a project repository. When ready, commit the website files and select **Settings → Pages → Deploy from a branch → main → /(root)**. No build is required. GitHub publication is separate from the existing outside preview.

## Previous version

`v0.1/` preserves the complete previous version, including its assets and folder study. The active preview runs from this project root.

## Homepage interactions

`js/home-motion.js` coordinates the independent 5.5-second breathing cycles (1–1.07 scale, including a 2.2-second rest, staggered by 1.1 seconds), 250ms hover transitions. `js/navigation-motion.js` supplies the shared 450ms fill-only SVG diffusion for homepage tiles and all top navigation links. There is no press-to-shrink state. Artwork remains on the inner tile so its transforms are preserved. Reduced-motion preferences disable continuous breathing.

Clicking a homepage button freezes its actual rendered pose, including an unfinished hover transition. `js/color-diffusion.js` traces the inside of its rotated rounded border and evolves one smooth SVG path outward with asymmetric directional speeds. The original border, shadow, and label fade in place; the path has no outline or visual effects and never uses a scale or circle reveal. Color gradually lightens within the same hue.

Once the viewport is covered, the browser opens the corresponding separate HTML page in the same tab. Each target declares its matching background before first paint; an early inline bootstrap also accepts the precise transition color from session storage. `js/page-entry.js` fades content in over 380ms. The bubbling `portfolio:section-select` event remains available with the section key in `event.detail.section`. Browser Back restores the homepage controls.

## Inner-page navigation

The homepage has no top navigation. Subpages share five centered links in order: Home, About Me, Portfolio, 3D & Visual, Computing. Unselected tiles keep their previous size, angle, fill, border, and hard shadow. The current route expands to twice the normal width and 1.1 times its height, turns horizontal, loses its shadow, and displays the page title in the existing serif face. There is no separate title above the page content.

A 380ms ease-in-out transition exchanges the old and new title widths together. A fixed header height keeps the content in place. The shared color diffusion records the previous route so the next page can animate from the previous selected state. Project detail pages display their project name inside the Portfolio tile. Home continues to diffuse into the original cream background.

## Portfolio presentations

Project order: Cardboard World -2026.08; Relics of Chang'an -2026.09; Magic Repair Shop -2026.10; N-01 -2026.11. Each supplied PDF is a single tall presentation page. The web version retains the original layout as a 2400px-wide WebP, with responsive, percentage-positioned hyperlinks matching the PDF annotations. Covers use the first-page header artwork. Originals are retained unchanged under `assets/projects/01` through `04`.

N-01 preserves its gameplay video and playable GitHub Pages link; Magic Repair Shop preserves its gameplay video link. The links remain clickable in their original artwork positions; separate video and play buttons are omitted. Presentations fit the available page width without custom zoom controls.

Validation covered ordering, image assets, page titles, link destinations, link alignment during zoom, responsive overflow, reset behavior, and original PDF responses. Original PDF copies were checked by SHA-256 against the supplied files. The playable N-01 URL opened successfully; YouTube playback could not be verified from this network. Intermediate PDF renders and local verification files live in ignored `tmp/`.

Project card captions are centered and have no decorative star. Detail pages use the full viewport width with 12–20px side gutters and show Open PDF centered above the presentation. Their bottom navigation uses square All projects and Next buttons with black outlines and hard shadows.

## 3D studies

`js/content.js` contains the four visualStudies pairs in their display order. Source images are copied unchanged into `assets/visual/`. The compact gallery keeps left/right comparisons in two columns and uses contain sizing to show each complete image. Each image has a #DCC9F0 double frame and a dark hard shadow matching the portrait treatment. Standalone row titles and the click-to-enlarge viewer are omitted. The reusable `hoverReveal` renderer and `.hover-reveal-*` classes reveal an opaque #DCC9F0 panel inside each image on hover or keyboard focus. Panels show the work name, Maya on the left or Adobe Substance 3D Painter on the right. Only the panel translates, over 280ms; reduced-motion preferences disable the transition.

## External preview

The current snapshot is publicly hosted as [outside](https://outside.mintylyric2.chatgpt.site). Its isolated publishing checkout is `outside/`, with the static export under `outside/dist/` (including an `outside.html` homepage alias). Site ID: `appgprj_6b15880de9488191adfdc448d28a0039`; published version 13, source commit `6f2ee72087d082433799749d93286aa137ac570b`. Changes to the working pages require another export and deployment to update this preview.

## Computing project

The centered resume-style text block and interface board share a 960px maximum width, matching the 3D & Visual gallery. Beneath the text, 28 interface items follow the supplied tall reference layout: login and registration with their components at the top; personal center, history and files across the middle; file results, company selection and fan results below; motor results and the two scanning screens at the bottom. The Role menu sits to the left of Registration with a gap between them. The unframed board uses proportional positions within a 1900 × 4410 layout. On mobile the board remains at least 720px wide and scrolls locally. Images do not open an enlarged view.

The supplied independent exports from `D:/download/铭牌识别系统/` are stored under `assets/computing/screens/`: lightweight SVGs are copied unchanged, and larger exports are rendered as 720px-wide WebP images. The old full-board export remains at `assets/computing/nameplate-design.png` for reference. `computingProject.screens` defines each item's image and board position. The pump results screen and its five incoming/outgoing connections are omitted; 51 prototype connections remain. Show interactions / Hide interactions toggles a dashed SVG arrow layer, hidden by default. Arrow endpoints derive from the relocated items and share the board coordinate system when resized or scrolled. Verified all 28 images, every connection endpoint, and mouse and keyboard toggling in the browser.

The centered interaction toggle uses a #FFD4AC sticker, a -3deg resting angle, and a 4px/5px black hard shadow. Hover straightens it at 1.05 scale; the persistent aria-pressed state uses 1.0 scale, no shadow, and the current page background. Transform, shadow, and background transitions take 220ms without changing the board layout.

Computing artwork uses a #F5F5F5 backing to match the original design canvas. Several exports contain translucent gradients; this backing preserves their pale yellow/green colors against the orange page background.

Folder organization validation covered 10 HTML pages and 41 local paths, including CSS fonts, project PDFs, images, and navigation at both the domain root and a GitHub repository subpath. The outside export retains lightweight redirects from the old flat page URLs to html/; the working source keeps only the homepage HTML at the root.
