import { loadStorefront } from './catalog.js';

const app = document.querySelector('#app');
const overlayRoot = document.querySelector('#overlay-root');
const state = {
  catalog: null,
  catalogSource: 'loading',
  route: '/',
  selected: new Set(),
  filters: { orientation: 'All', daypart: 'All' },
  returnFocus: null
};

const icons = {
  arrow: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
  menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<span aria-hidden="true">×</span>',
  plus: '<span aria-hidden="true">+</span>',
  check: '<span aria-hidden="true">✓</span>'
};

const esc = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
}[char]));

function currentPath() {
  const raw = location.hash.slice(1) || '/';
  return raw.split('?')[0] || '/';
}

function collectionBySlug(slug) {
  return state.catalog.collections.find((collection) => collection.slug === slug);
}

function allClips() {
  return state.catalog.collections.flatMap((collection) => collection.clips.map((clip) => ({ ...clip, collection })));
}

function clipById(id) {
  return allClips().find((clip) => clip.id === id);
}

function header() {
  const isHome = state.route === '/';
  return `
    <header class="header">
      <div class="shell header-inner">
        <a class="brand" href="#/" aria-label="VClip home"><span class="brand-mark">V</span>VCLIP</a>
        <nav class="nav" aria-label="Primary navigation">
          <a href="#/#collections" ${isHome ? 'aria-current="page"' : ''}>Collections</a>
          <a href="#/#custom">Custom footage</a>
          <button class="text-button" data-inquiry="general">Licensing</button>
        </nav>
        <div class="header-actions">
          <button class="secondary-button" data-inquiry="general">Talk about a project</button>
          <a class="primary-button" href="#/#collections">Explore footage ${icons.arrow}</a>
          <button class="icon-button mobile-toggle" data-mobile-menu aria-label="Open navigation">${icons.menu}</button>
        </div>
      </div>
    </header>`;
}

function footer() {
  return `
    <footer class="footer">
      <div class="shell footer-card">
        <div class="footer-brand"><span class="brand-mark">V</span>VClip <span class="muted">· Bay Area aerial archive</span></div>
        <nav class="footer-nav" aria-label="Footer navigation">
          <a href="#/">Home</a>
          <button class="text-button muted" data-inquiry="general">Licensing</button>
          <button class="text-button muted" data-inquiry="custom">Custom shoots</button>
        </nav>
      </div>
    </footer>`;
}

function mosaic(images, className = 'collection-mosaic') {
  return `<div class="${className}">${images.slice(0, 3).map((image) => `
    <figure><img src="${esc(image.src)}" alt="${esc(image.alt)}" style="object-position:${esc(image.position || '50% 50%')}" loading="lazy" /></figure>`).join('')}</div>`;
}

function homePage() {
  const [sf, bay] = state.catalog.collections;
  const heroImages = sf?.images || state.catalog.collections[0].images;
  return `
    <main id="main">
      <section class="hero">
        <div class="shell">
          <div class="hero-frame">
            <div class="hero-grid">
              <div class="hero-copy">
                <p class="eyebrow">${esc(state.catalog.brand.eyebrow)}</p>
                <h1>Finish the <span class="serif">project.</span></h1>
                <p>${esc(state.catalog.brand.subhead)}</p>
                <div class="hero-actions">
                  <a class="primary-button" href="#/#collections">See the collections ${icons.arrow}</a>
                  <button class="secondary-button" data-inquiry="custom">Need a specific shot?</button>
                </div>
                <div class="hero-proof"><span>Original footage</span><span>Production-ready masters</span><span>Direct licensing</span></div>
              </div>
              <div class="hero-visual">
                ${mosaic(heroImages, 'hero-mosaic')}
                <a class="hero-note" href="#/collection/${esc(sf.slug)}">
                  <small>FEATURED COLLECTION</small><b>San Francisco</b><span>${esc(sf.featuredLabel)}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section" id="collections">
        <div class="shell">
          <header class="section-head">
            <div><p class="eyebrow">Two ways in</p><h2>The archive, without the stock-site noise.</h2><p class="intro">Start with San Francisco or open up the full Bay Area. Every collection is curated around footage that actually belongs together.</p></div>
          </header>
          <div class="collections-stack">
            ${state.catalog.collections.map(collectionCard).join('')}
          </div>
        </div>
      </section>

      <section class="section compact">
        <div class="shell">
          <div class="value-strip">
            <div class="value-card"><span class="num">01</span><b>Clean masters</b><p>The public site shows previews. Licensed delivery comes from the approved master layer.</p></div>
            <div class="value-card"><span class="num">02</span><b>Selected, not scraped</b><p>This is one authored archive with consistent edit and color standards, not an infinite marketplace.</p></div>
            <div class="value-card"><span class="num">03</span><b>Built for creative teams</b><p>Landscape, vertical, establishing, detail, city, coast, warm light, blue hour—the practical stuff.</p></div>
            <div class="value-card"><span class="num">04</span><b>Ask for the missing shot</b><p>If the archive does not have it, the same pipeline supports a custom shoot and new delivery.</p></div>
          </div>
        </div>
      </section>

      <section class="section" id="custom">
        <div class="shell">
          <div class="custom-banner">
            <img src="${esc(bay.images[0].src)}" alt="Bay Area aerial footage" loading="lazy" />
            <div class="custom-copy"><p class="eyebrow light">Custom footage</p><h2>Tell me the shot you wish existed.</h2><p>Location, direction, time of day, format, campaign context—send the brief. Existing footage is the fast option; a targeted shoot is the second.</p><button class="primary-button" data-inquiry="custom">Describe the shot ${icons.arrow}</button></div>
          </div>
        </div>
      </section>
    </main>`;
}

function collectionCard(collection) {
  return `
    <a class="collection-card" data-accent="${esc(collection.accent || '')}" href="#/collection/${esc(collection.slug)}">
      <div class="collection-copy">
        <p class="eyebrow">${esc(collection.eyebrow)}</p>
        <h3>${esc(collection.title)}</h3>
        <p>${esc(collection.statement)}</p>
        <div class="collection-meta"><span class="pill">${esc(collection.countLabel)}</span><span class="pill">${esc(collection.scopeLabel)}</span></div>
        <span class="collection-link">Explore ${esc(collection.title)} <span class="arrow">${icons.arrow}</span></span>
      </div>
      <div class="collection-visual">${mosaic(collection.images)}<div class="collection-badge">${esc(collection.featuredLabel)}</div></div>
    </a>`;
}

function collectionPage(collection) {
  const orientations = ['All', ...new Set(collection.clips.map((clip) => clip.orientation))];
  const dayparts = ['All', ...new Set(collection.clips.map((clip) => clip.daypart))];
  const filtered = collection.clips.filter((clip) =>
    (state.filters.orientation === 'All' || clip.orientation === state.filters.orientation) &&
    (state.filters.daypart === 'All' || clip.daypart === state.filters.daypart)
  );
  return `
    <main id="main">
      <section class="page-hero"><div class="shell"><div class="page-hero-card"><div class="page-hero-grid">
        <div class="page-hero-copy"><p class="eyebrow light">${esc(collection.eyebrow)}</p><h1>${esc(collection.title)}</h1><p>${esc(collection.statement)}</p><div class="pill-row">${collection.proof.map((item) => `<span class="pill dark">${esc(item)}</span>`).join('')}</div><div class="page-hero-actions"><button class="primary-button" data-inquiry="${esc(collection.slug)}">Request collection license ${icons.arrow}</button><a class="secondary-button" href="#/#collections">Back to collections</a></div></div>
        <div class="page-visual">${mosaic(collection.images, 'mini-mosaic')}</div>
      </div></div></div></section>
      <div class="inventory-bar"><div class="shell inventory-inner"><div class="filters" aria-label="Clip filters">
        ${orientations.map((value) => `<button class="filter ${state.filters.orientation === value ? 'active' : ''}" data-filter-kind="orientation" data-filter-value="${esc(value)}">${esc(value)}</button>`).join('')}
        ${dayparts.map((value) => `<button class="filter ${state.filters.daypart === value ? 'active' : ''}" data-filter-kind="daypart" data-filter-value="${esc(value)}">${esc(value)}</button>`).join('')}
      </div><span class="inventory-count">${filtered.length} preview${filtered.length === 1 ? '' : 's'} shown</span></div></div>
      <section class="section"><div class="shell"><header class="section-head"><div><p class="eyebrow">Preview the material</p><h2>Footage worth opening full-screen.</h2><p class="intro">Select useful shots as you browse. Your selection follows you into the license inquiry so the conversation can start with specifics.</p></div></header>
        <div class="clip-grid">${filtered.length ? filtered.map((clip) => clipCard(clip, collection)).join('') : '<p class="muted">No clips match those filters.</p>'}</div>
      </div></section>
      <section class="section compact"><div class="shell"><div class="custom-banner"><img src="${esc(collection.images[3]?.src || collection.images[0].src)}" alt="${esc(collection.title)} aerial preview" loading="lazy"/><div class="custom-copy"><p class="eyebrow light">Direct licensing</p><h2>Want the whole collection?</h2><p>Send the use case, company, campaign, and timing. VClip can license a curated set or build a narrower delivery around the shots you picked.</p><button class="primary-button" data-inquiry="${esc(collection.slug)}">Start the license request ${icons.arrow}</button></div></div></div></section>
    </main>${selectionDock(collection)}`;
}

function clipCard(clip) {
  const selected = state.selected.has(clip.id);
  return `
    <article class="clip-card" data-clip-card="${esc(clip.id)}">
      <button class="clip-select ${selected ? 'selected' : ''}" data-select-clip="${esc(clip.id)}" aria-label="${selected ? 'Remove' : 'Add'} ${esc(clip.title)} ${selected ? 'from' : 'to'} inquiry">${selected ? icons.check : icons.plus}</button>
      <button class="clip-card" data-open-clip="${esc(clip.id)}" aria-label="Open preview: ${esc(clip.title)}">
        <span class="clip-media"><img src="${esc(clip.posterUrl || clip.image)}" alt="${esc(clip.title)}" style="object-position:${esc(clip.position)}" loading="lazy"/><span class="clip-overlay"><span class="clip-tag">${esc(clip.orientation)}</span><span class="clip-tag">${esc(clip.daypart)}</span></span></span>
        <span class="clip-copy"><span><b>${esc(clip.title)}</b><small>${esc(clip.area)}</small></span><span class="clip-duration">${esc(clip.duration)}</span></span>
      </button>
    </article>`;
}

function selectionDock(collection) {
  const count = [...state.selected].filter((id) => collection.clips.some((clip) => clip.id === id)).length;
  return `<div class="selection-dock ${count ? 'visible' : ''}" role="status"><span>${count} shot${count === 1 ? '' : 's'} selected</span><button data-inquiry="${esc(collection.slug)}">Request these shots</button></div>`;
}

function render() {
  if (!state.catalog) {
    app.innerHTML = '<main class="loading"><div class="loading-card">Opening the VClip archive…</div></main>';
    return;
  }
  state.route = currentPath();
  let page = homePage();
  if (state.route.startsWith('/collection/')) {
    const slug = state.route.split('/').filter(Boolean).pop();
    const collection = collectionBySlug(slug);
    page = collection ? collectionPage(collection) : `<main id="main" class="loading"><div class="loading-card">Collection not found. <a href="#/">Return home.</a></div></main>`;
  }
  app.innerHTML = header() + page + footer();
  if (location.hash.includes('#collections') || location.hash.includes('#custom')) requestAnimationFrame(() => document.getElementById(location.hash.split('#').pop())?.scrollIntoView());
}

function openOverlay(content, options = {}) {
  state.returnFocus = document.activeElement;
  overlayRoot.innerHTML = `<div class="overlay" data-overlay-backdrop>${content}</div>`;
  document.body.classList.add('modal-open');
  requestAnimationFrame(() => overlayRoot.querySelector(options.focus || 'button,input,select,textarea,a')?.focus());
}

function closeOverlay() {
  overlayRoot.innerHTML = '';
  document.body.classList.remove('modal-open');
  state.returnFocus?.focus?.();
  state.returnFocus = null;
}

function openViewer(clip) {
  openOverlay(`<div class="viewer" role="dialog" aria-modal="true" aria-labelledby="viewer-title"><div class="viewer-grid"><div class="viewer-media">${clip.previewUrl ? `<video src="${esc(clip.previewUrl)}" poster="${esc(clip.posterUrl || clip.image)}" controls autoplay muted playsinline></video>` : `<img src="${esc(clip.posterUrl || clip.image)}" alt="${esc(clip.title)}" style="object-position:${esc(clip.position)}"/>`}<div class="viewer-watermark">VCLIP</div></div><div class="viewer-copy"><button class="dialog-close" data-close-overlay aria-label="Close preview">${icons.close}</button><p class="eyebrow light">${esc(clip.collection.title)} preview</p><h2 id="viewer-title">${esc(clip.title)}</h2><p>${esc(clip.area)} · ${esc(clip.daypart)}. This interface swaps seamlessly to real preview video when the publishing layer supplies a preview URL.</p><div class="pill-row"><span class="pill dark">${esc(clip.orientation)}</span><span class="pill dark">${esc(clip.duration)}</span><span class="pill dark">Watermarked preview</span></div><button class="primary-button" data-select-and-inquire="${esc(clip.id)}">Ask about this shot ${icons.arrow}</button></div></div></div>`, { focus: '[data-close-overlay]' });
}

function inquiryContext(kind) {
  const collection = collectionBySlug(kind);
  const selected = allClips().filter((clip) => state.selected.has(clip.id));
  return { collection, selected };
}

function openInquiry(kind = 'general') {
  const { collection, selected } = inquiryContext(kind);
  const selectedLines = selected.length ? selected.map((clip) => `• ${clip.collection.title}: ${clip.title} (${clip.id})`).join('\n') : '';
  openOverlay(`<div class="dialog" role="dialog" aria-modal="true" aria-labelledby="inquiry-title"><button class="dialog-close" data-close-overlay aria-label="Close inquiry">${icons.close}</button><div class="dialog-body"><p class="eyebrow">${kind === 'custom' ? 'Custom footage brief' : 'License inquiry'}</p><h2 id="inquiry-title">${kind === 'custom' ? 'Describe the shot.' : `Tell me what you’re making${collection ? ` with ${esc(collection.title)}` : ''}.`}</h2><p>${kind === 'custom' ? 'Give me the location, direction, time of day, format, deadline, and where the footage will appear.' : 'No account, cart, or fake checkout. Send the actual use case and the request can be priced and scoped like a real creative job.'}</p><form id="inquiry-form" data-inquiry-kind="${esc(kind)}"><div class="form-grid"><div class="field"><label for="name">Name</label><input id="name" name="name" autocomplete="name" required/></div><div class="field"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" required/></div><div class="field"><label for="company">Company / project</label><input id="company" name="company" autocomplete="organization"/></div><div class="field"><label for="use">Use</label><select id="use" name="use"><option>Digital / social ad</option><option>Brand film</option><option>Website / product</option><option>Editorial</option><option>Event / presentation</option><option>Other</option></select></div><div class="field full"><label for="details">What do you need?</label><textarea id="details" name="details" required>${esc(kind === 'custom' ? '' : selectedLines)}</textarea></div></div><div class="form-actions"><span class="form-status" id="form-status">${state.catalog.brand.inquiryEndpoint ? 'This sends directly to the configured VClip inquiry endpoint.' : state.catalog.brand.contactEmail ? `This opens an email to ${esc(state.catalog.brand.contactEmail)}.` : 'Backend not connected yet: submitting copies a complete inquiry to your clipboard.'}</span><button class="primary-button" type="submit">${state.catalog.brand.inquiryEndpoint ? 'Send inquiry' : state.catalog.brand.contactEmail ? 'Open email' : 'Copy inquiry'} ${icons.arrow}</button></div></form></div></div>`, { focus: '#name' });
}

function buildInquiryText(form, kind) {
  const values = Object.fromEntries(new FormData(form));
  const { collection, selected } = inquiryContext(kind);
  const shotLines = selected.length ? selected.map((clip) => `- ${clip.collection.title} / ${clip.title} / ${clip.id}`).join('\n') : '- No specific preview shots selected';
  return `VClip ${kind === 'custom' ? 'custom footage brief' : 'license inquiry'}\n\nName: ${values.name}\nEmail: ${values.email}\nCompany / project: ${values.company || '—'}\nUse: ${values.use || '—'}\nCollection: ${collection?.title || 'General / undecided'}\n\nSelected shots:\n${shotLines}\n\nDetails:\n${values.details}`;
}

async function submitInquiry(form) {
  const kind = form.dataset.inquiryKind || 'general';
  const status = form.querySelector('#form-status');
  const button = form.querySelector('button[type="submit"]');
  const values = Object.fromEntries(new FormData(form));
  const text = buildInquiryText(form, kind);
  status.classList.remove('error');
  button.disabled = true;
  try {
    if (state.catalog.brand.inquiryEndpoint) {
      status.textContent = 'Sending…';
      const response = await fetch(state.catalog.brand.inquiryEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...values, kind, selectedClipIds: [...state.selected], message: text }) });
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      status.textContent = 'Sent. The request is in.';
      form.reset();
      return;
    }
    if (state.catalog.brand.contactEmail) {
      location.href = `mailto:${encodeURIComponent(state.catalog.brand.contactEmail)}?subject=${encodeURIComponent(`VClip ${kind === 'custom' ? 'custom footage' : 'license'} inquiry`)}&body=${encodeURIComponent(text)}`;
      status.textContent = 'Opening your email client…';
      return;
    }
    await navigator.clipboard.writeText(text);
    status.textContent = 'Copied. Paste the inquiry into email or DM.';
  } catch (error) {
    console.error(error);
    status.classList.add('error');
    status.textContent = navigator.clipboard ? 'Could not complete the request. Try again or copy the details manually.' : 'Clipboard access is unavailable here. Copy the details manually.';
  } finally {
    button.disabled = false;
  }
}

function openMobileMenu() {
  openOverlay(`<div class="mobile-panel" role="dialog" aria-modal="true" aria-label="Navigation"><nav><button data-close-overlay aria-label="Close menu">Close ×</button><a href="#/" data-close-overlay>Home</a><a href="#/#collections" data-close-overlay>Collections</a><a href="#/#custom" data-close-overlay>Custom footage</a><button data-inquiry="general">Licensing</button></nav></div>`, { focus: '[data-close-overlay]' });
}

function toggleClip(id) {
  state.selected.has(id) ? state.selected.delete(id) : state.selected.add(id);
  render();
}

document.addEventListener('click', (event) => {
  const select = event.target.closest('[data-select-clip]');
  if (select) { event.preventDefault(); event.stopPropagation(); toggleClip(select.dataset.selectClip); return; }
  const openClip = event.target.closest('[data-open-clip]');
  if (openClip) { const clip = clipById(openClip.dataset.openClip); if (clip) openViewer(clip); return; }
  const selectAndInquire = event.target.closest('[data-select-and-inquire]');
  if (selectAndInquire) { state.selected.add(selectAndInquire.dataset.selectAndInquire); closeOverlay(); openInquiry(clipById(selectAndInquire.dataset.selectAndInquire)?.collection.slug || 'general'); return; }
  const inquiry = event.target.closest('[data-inquiry]');
  if (inquiry) { event.preventDefault(); openInquiry(inquiry.dataset.inquiry); return; }
  if (event.target.closest('[data-mobile-menu]')) { openMobileMenu(); return; }
  if (event.target.closest('[data-close-overlay]') || (event.target.matches('[data-overlay-backdrop]') && !event.target.closest('.dialog,.viewer,.mobile-panel nav'))) { closeOverlay(); return; }
  const filter = event.target.closest('[data-filter-kind]');
  if (filter) { state.filters[filter.dataset.filterKind] = filter.dataset.filterValue; render(); }
});

document.addEventListener('submit', (event) => {
  if (event.target.id === 'inquiry-form') { event.preventDefault(); submitInquiry(event.target); }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && overlayRoot.firstChild) closeOverlay();
});

addEventListener('hashchange', () => {
  state.filters = { orientation: 'All', daypart: 'All' };
  render();
  if (!location.hash.includes('#')) scrollTo({ top: 0, behavior: 'instant' });
});

(async function init() {
  render();
  const { catalog, source } = await loadStorefront();
  state.catalog = catalog;
  state.catalogSource = source;
  render();
})();
