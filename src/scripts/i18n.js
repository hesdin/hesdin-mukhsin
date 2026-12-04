import { content } from '../data/content.js';
import { pricingContent } from '../data/pricing.js';

const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);

function resolve(lang, key) {
  if (key.startsWith('pricing.')) return get(pricingContent[lang], key.slice(8));
  return get(content[lang], key);
}

/**
 * Types `text` into `el` like a terminal. The not-yet-typed part stays in the
 * layout (hidden) so the page does not jump while typing.
 */
function typeInto(el, text) {
  clearTimeout(el._typeTimer);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const typed = document.createElement('span');
  const caret = document.createElement('span');
  caret.className = 'code-caret';
  caret.setAttribute('aria-hidden', 'true');
  const rest = document.createElement('span');
  rest.style.visibility = 'hidden';
  rest.setAttribute('aria-hidden', 'true');
  el.setAttribute('aria-label', text);
  el.replaceChildren(typed, caret, rest);
  if (reduce) { typed.textContent = text; return; }
  rest.textContent = text;
  let i = 0;
  let deleting = false;
  const render = () => {
    typed.textContent = text.slice(0, i);
    rest.textContent = text.slice(i);
  };
  // Type -> pause -> backspace -> pause -> type again, forever.
  const step = () => {
    let delay;
    if (!deleting) {
      i += 1;
      render();
      if (i >= text.length) { deleting = true; delay = 2800; }
      else {
        const ch = text[i - 1];
        delay = ch === ',' || ch === '.' ? 220 : 24 + Math.random() * 40;
      }
    } else {
      i = Math.max(0, i - 2);
      render();
      if (i === 0) { deleting = false; delay = 600; }
      else delay = 14;
    }
    el._typeTimer = setTimeout(step, delay);
  };
  el._typeTimer = setTimeout(step, 750);
}

/**
 * Hero code card: types itself once (line by line, syntax coloured), then
 * cycles the `status` value with a short type/erase effect.
 */
function renderCodeCard(lang) {
  const pre = document.querySelector('[data-code-card]');
  const c = content[lang];
  if (!pre || !c) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const card = c.hero.card;
  const builds = c.techStack.filter((x) => !x.hideInCard).slice(0, 3).map((x) => x.name);

  // Segments: [text, token class]. `status` is the only dynamic one.
  const segs = [
    ['const', 'tok-kw'], [' ', ''], ['hesdin', 'tok-var'], [' = {\n', 'tok-pn'],
    ['  role', 'tok-prop'], [': ', 'tok-pn'], ['"' + card.role + '"', 'tok-str'], [',\n', 'tok-pn'],
    ['  builds', 'tok-prop'], [': [\n', 'tok-pn'],
    ...builds.flatMap((n) => [['    ', ''], ['"' + n + '"', 'tok-str'], [',\n', 'tok-pn']]),
    ['  ],\n', 'tok-pn'],
    ['  based', 'tok-prop'], [': ', 'tok-pn'], ['"Makassar, ID"', 'tok-str'], [',\n', 'tok-pn'],
    ['  status', 'tok-prop'], [': ', 'tok-pn'], ['"' + card.status + '"', 'tok-str'], [' ', ''],
    ['●', 'tok-dot'], ['\n', ''], ['};', 'tok-pn'],
  ];
  const statusIdx = segs.findIndex((x) => x[0] === '"' + card.status + '"');
  const statuses = (card.statuses || [card.status]).map((x) => '"' + x + '"');

  const code = document.createElement('code');
  const nodes = segs.map(([text, cls]) => {
    const el = document.createElement('span');
    if (cls === 'tok-dot') el.style.color = 'var(--accent)';
    else if (cls) el.className = cls;
    code.appendChild(el);
    return el;
  });
  const caret = document.createElement('span');
  caret.className = 'code-caret code-caret-inline';
  caret.setAttribute('aria-hidden', 'true');
  const show = (shown, caretAfter) => {
    nodes.forEach((el, i) => { el.textContent = segs[i][0].slice(0, shown[i]); });
    nodes[caretAfter]?.after(caret);
  };

  clearTimeout(pre._cardTimer);
  pre.style.minHeight = '';
  const full = segs.map((x) => x[0].length);
  pre.replaceChildren(code);

  // Lock the height of the finished card so nothing jumps while typing.
  show(full, segs.length - 1);
  caret.remove();
  pre.style.minHeight = pre.offsetHeight + 'px';

  if (reduce) return;

  const total = full.reduce((a, b) => a + b, 0);
  const shown = segs.map(() => 0);
  let typedChars = 0;
  const intro = () => {
    typedChars += 1;
    let left = typedChars;
    let active = 0;
    shown.forEach((_, i) => {
      shown[i] = Math.max(0, Math.min(full[i], left));
      if (shown[i] > 0) active = i;
      left -= full[i];
    });
    show(shown, active);
    if (typedChars < total) {
      const ch = segs.flatMap((x) => x[0].split(''))[typedChars - 1];
      pre._cardTimer = setTimeout(intro, ch === '\n' ? 160 : 18 + Math.random() * 28);
    } else {
      pre._cardTimer = setTimeout(cycle, 3500);
    }
  };

  let n = 0;
  const cycle = () => {
    n = (n + 1) % statuses.length;
    const next = statuses[n];
    let len = segs[statusIdx][0].length;
    const erase = () => {
      len = Math.max(1, len - 2);
      shown[statusIdx] = len;
      show(shown, statusIdx);
      if (len > 1) { pre._cardTimer = setTimeout(erase, 16); return; }
      segs[statusIdx][0] = next;
      full[statusIdx] = next.length;
      let k = 1;
      const write = () => {
        k += 1;
        shown[statusIdx] = k;
        show(shown, statusIdx);
        if (k < next.length) pre._cardTimer = setTimeout(write, 34);
        else pre._cardTimer = setTimeout(cycle, 3500);
      };
      pre._cardTimer = setTimeout(write, 120);
    };
    erase();
  };

  show(shown, 0);
  pre._cardTimer = setTimeout(intro, 900);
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
        const b = document.createElement('span');
      b.className = 'code-sub';
      el.appendChild(b);
      typeInto(b, second);
    }
  });

  renderCodeCard(lang);

  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    // format: "attr:key"
    const [attr, key] = el.getAttribute('data-i18n-attr').split(':');
    const value = resolve(lang, key);
    if (typeof value === 'string') el.setAttribute(attr, value);
  });
}
