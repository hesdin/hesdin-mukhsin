import { content } from '../data/content.js';
import { pricingContent } from '../data/pricing.js';

const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);

function resolve(lang, key) {
  if (key.startsWith('pricing.')) return get(pricingContent[lang], key.slice(8));
  return get(content[lang], key);
}

/**
 * Replaces text for every [data-i18n="path.to.key"] element.
 * Headline elements ([data-i18n-headline]) are split into two sentences.
 */
export function applyI18n(lang) {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = resolve(lang, el.getAttribute('data-i18n'));
    if (typeof value === 'string') el.textContent = value;
  });

  document.querySelectorAll('[data-i18n-headline]').forEach((el) => {
    const value = resolve(lang, el.getAttribute('data-i18n-headline'));
    if (typeof value !== 'string') return;
    const [first, ...rest] = value.split('.');
    const second = rest.join('.').trim();
    el.replaceChildren();
    const a = document.createElement('span');
    a.textContent = first + (second ? '.' : '');
    el.appendChild(a);
    if (second) {
      el.appendChild(document.createElement('br'));
      const b = document.createElement('span');
      b.className = 'serif-italic text-[color:var(--accent-text)]';
      b.textContent = second;
      el.appendChild(b);
    }
  });

  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    // format: "attr:key"
    const [attr, key] = el.getAttribute('data-i18n-attr').split(':');
    const value = resolve(lang, key);
    if (typeof value === 'string') el.setAttribute(attr, value);
  });
}
