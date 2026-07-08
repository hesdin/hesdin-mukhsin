// Custom cursor script
export function initCursor() {
  const dot = document.querySelector('.cursor-dot');
  if (!dot) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let target = { x: 0, y: 0 };
  let current = { x: 0, y: 0 };
  let isVisible = false;
  let rafId = null;

  function update() {
    const ease = prefersReducedMotion.matches ? 1 : 0.18;
    current.x += (target.x - current.x) * ease;
    current.y += (target.y - current.y) * ease;
    dot.style.setProperty('--x', `${current.x}px`);
    dot.style.setProperty('--y', `${current.y}px`);
    rafId = requestAnimationFrame(update);
  }

  function handleMove(e) {
    target.x = e.clientX;
    target.y = e.clientY;
    if (!isVisible) {
      isVisible = true;
      dot.style.opacity = '1';
    }
  }

  function handleLeave() {
    isVisible = false;
    dot.style.opacity = '0';
  }

  window.addEventListener('mousemove', handleMove);
  window.addEventListener('mouseleave', handleLeave);
  rafId = requestAnimationFrame(update);

  return () => {
    window.removeEventListener('mousemove', handleMove);
    window.removeEventListener('mouseleave', handleLeave);
    if (rafId) cancelAnimationFrame(rafId);
  };
}
