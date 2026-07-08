// Gallery lightbox script
let activeItem = null;
let zoom = 1;
let offset = { x: 0, y: 0 };
let isDragging = false;
let dragStart = { x: 0, y: 0 };
let lastOffset = { x: 0, y: 0 };

export function initGallery() {
  const list = document.getElementById('gallery-list');
  if (!list) return;

  // Prev/Next buttons
  const prevBtn = document.getElementById('gallery-prev');
  const nextBtn = document.getElementById('gallery-next');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const step = getScrollStep();
      list.scrollBy({ left: -step, behavior: 'smooth' });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const step = getScrollStep();
      list.scrollBy({ left: step, behavior: 'smooth' });
    });
  }

  // Gallery item clicks
  document.querySelectorAll('[data-gallery-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.getAttribute('data-gallery-open'));
      openLightbox(index);
    });
  });
}

function getScrollStep() {
  const list = document.getElementById('gallery-list');
  if (!list) return 360;
  const firstItem = list.querySelector('article');
  if (!firstItem) return 360;
  return firstItem.getBoundingClientRect().width + 40;
}

function openLightbox(index) {
  const t = window.__galleryData;
  if (!t || !t.items[index]) return;

  activeItem = t.items[index];
  zoom = 1;
  offset = { x: 0, y: 0 };
  lastOffset = { x: 0, y: 0 };

  const lightbox = document.getElementById('gallery-lightbox');
  if (!lightbox) return;

  const img = lightbox.querySelector('img');
  const title = lightbox.querySelector('[data-lightbox-title]');
  const desc = lightbox.querySelector('[data-lightbox-desc]');

  if (img) {
    img.src = activeItem.image;
    img.alt = activeItem.title;
  }
  if (title) title.textContent = activeItem.title;
  if (desc) desc.textContent = activeItem.description;

  lightbox.classList.remove('hidden');
  lightbox.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

export function closeLightbox() {
  const lightbox = document.getElementById('gallery-lightbox');
  if (!lightbox) return;

  lightbox.classList.add('hidden');
  lightbox.classList.remove('flex');
  document.body.style.overflow = '';
  activeItem = null;
}

export function zoomIn() {
  zoom = Math.min(2.5, zoom + 0.25);
  updateTransform();
}

export function zoomOut() {
  zoom = Math.max(1, zoom - 0.25);
  updateTransform();
}

function updateTransform() {
  const container = document.getElementById('gallery-container');
  if (!container) return;

  const inner = container.querySelector('[data-lightbox-inner]');
  if (!inner) return;

  if (zoom <= 1) {
    offset = { x: 0, y: 0 };
    lastOffset = { x: 0, y: 0 };
  }

  inner.style.transform = `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`;
  inner.style.touchAction = zoom > 1 ? 'none' : 'auto';

  // Update zoom buttons
  const zoomOutBtn = document.getElementById('gallery-zoom-out');
  const zoomInBtn = document.getElementById('gallery-zoom-in');
  if (zoomOutBtn) zoomOutBtn.disabled = zoom <= 1;
  if (zoomInBtn) zoomInBtn.disabled = zoom >= 2.5;
}

export function initLightboxDrag() {
  const container = document.getElementById('gallery-container');
  if (!container) return;

  container.addEventListener('pointerdown', (e) => {
    if (zoom <= 1) return;
    isDragging = true;
    dragStart = { x: e.clientX, y: e.clientY };
    e.preventDefault();
    container.setPointerCapture(e.pointerId);
  });

  container.addEventListener('pointermove', (e) => {
    if (!isDragging || zoom <= 1) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    const dragFactor = 0.25;
    const maxStep = 28;

    const nextOffset = clampOffset({
      x: lastOffset.x + Math.max(-maxStep, Math.min(maxStep, dx * dragFactor)),
      y: lastOffset.y + Math.max(-maxStep, Math.min(maxStep, dy * dragFactor)),
    });

    lastOffset = nextOffset;
    offset = nextOffset;
    updateTransform();
  });

  container.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    container.releasePointerCapture(e.pointerId);
  });

  container.addEventListener('pointerleave', () => {
    isDragging = false;
  });
}

function clampOffset(nextOffset) {
  const container = document.getElementById('gallery-container');
  if (!container) return nextOffset;

  const { width, height } = container.getBoundingClientRect();
  const maxX = Math.max(0, (width * (zoom - 1)) / 2);
  const maxY = Math.max(0, (height * (zoom - 1)) / 2);

  return {
    x: Math.min(maxX, Math.max(-maxX, nextOffset.x)),
    y: Math.min(maxY, Math.max(-maxY, nextOffset.y)),
  };
}
