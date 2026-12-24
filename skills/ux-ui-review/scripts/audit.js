// Run inside the page under review. Read-only; returns JSON.
(() => {
  const LIMIT = 25;
  const cv = document.createElement('canvas');
  cv.width = cv.height = 1;
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  // Read any color syntax (rgb, oklch, color()...) through a canvas
  const parse = (c) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = c;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    return { r, g, b, a: a / 255 };
  };
  const over = (top, bot) => ({
    r: top.r * top.a + bot.r * (1 - top.a),
    g: top.g * top.a + bot.g * (1 - top.a),
    b: top.b * top.a + bot.b * (1 - top.a),
    a: 1,
  });
  const lum = ({ r, g, b }) => {
    const [x, y, z] = [r, g, b].map((v) => {
      v /= 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * x + 0.7152 * y + 0.0722 * z;
  };
  const ratio = (a, b) => {
    const [hi, lo] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (hi + 0.05) / (lo + 0.05);
  };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  };
  const label = (el) => {
    let s = el.tagName.toLowerCase();
    if (el.id) s += '#' + el.id;
    else if (typeof el.className === 'string' && el.className.trim()) s += '.' + el.className.trim().split(/\s+/)[0];
    const text = (el.innerText || el.value || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ');
    return text ? `${s} "${text.slice(0, 40)}"` : s;
  };
  // Effective background: blend layers from the element to the root. null = image or gradient, cannot measure
  const background = (el) => {
    const layers = [];
    for (let n = el; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.backgroundImage !== 'none') return null;
      const c = parse(s.backgroundColor);
      if (c.a > 0) layers.push(c);
      if (c.a >= 1) break;
    }
    return layers.reverse().reduce((bg, c) => over(c, bg), { r: 255, g: 255, b: 255, a: 1 });
  };

  const all = [...document.body.querySelectorAll('*')].filter(visible);
  const contrastFails = [];
  const contrastUnmeasured = [];
  for (const el of all) {
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!own || el.closest('[disabled],[aria-disabled="true"],[aria-hidden="true"]')) continue;
    const s = getComputedStyle(el);
    const bg = background(el);
    if (!bg) { contrastUnmeasured.push(label(el)); continue; }
    const fg = over(parse(s.color), bg);
    const size = parseFloat(s.fontSize);
    const need = size >= 24 || (size >= 18.66 && +s.fontWeight >= 700) ? 3 : 4.5;
    const got = ratio(fg, bg);
    if (got < need) contrastFails.push({ el: label(el), ratio: Math.floor(got * 100) / 100, need, fontSize: size });
  }

  const SEL = 'a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=link],[role=tab],[role=checkbox],[role=switch],[onclick]';
  const controls = all.filter((el) => el.matches(SEL));
  const rects = controls.map((el) => el.getBoundingClientRect());
  // Links inside a sentence are exempt (2.5.8 inline)
  const inline = (el) => el.tagName === 'A' && getComputedStyle(el).display === 'inline' &&
    el.parentElement.textContent.trim().length > el.textContent.trim().length;
  const smallTargets = [];
  controls.forEach((el, i) => {
    const r = rects[i];
    if ((r.width >= 24 && r.height >= 24) || inline(el)) return;
    const cx = r.x + r.width / 2;
    const cy = r.y + r.height / 2;
    // Spacing exception: a 24px circle that touches no other target
    const crowded = rects.some((o, j) => {
      if (j === i || controls[j].contains(el) || el.contains(controls[j])) return false;
      if (o.width < 24 || o.height < 24) return Math.hypot(o.x + o.width / 2 - cx, o.y + o.height / 2 - cy) < 24;
      return Math.hypot(Math.max(o.left - cx, 0, cx - o.right), Math.max(o.top - cy, 0, cy - o.bottom)) < 12;
    });
    if (crowded) smallTargets.push({ el: label(el), w: Math.round(r.width), h: Math.round(r.height) });
  });

  const name = (el) => {
    const ids = (el.getAttribute('aria-labelledby') || '').split(/\s+/);
    const byId = ids.map((id) => document.getElementById(id)?.textContent || '').join('');
    const labels = [...(el.labels || [])].map((l) => l.textContent).join('');
    const value = ['button', 'submit', 'reset'].includes(el.type) ? el.value : '';
    const alt = [...el.querySelectorAll('img[alt],svg title,[aria-label]')]
      .map((n) => n.getAttribute('alt') || n.getAttribute('aria-label') || n.textContent).join('');
    const own = el.matches('input,select,textarea') ? '' : el.innerText;
    return [byId, el.getAttribute('aria-label'), labels, value, own, alt, el.getAttribute('title'), el.getAttribute('alt')]
      .join('').trim();
  };
  const unnamed = controls.filter((el) => !name(el)).map((el) => {
    const hint = el.getAttribute('placeholder');
    return label(el) + (hint ? ` (placeholder only: "${hint}")` : '');
  });

  const text = document.body.innerText;
  const placeholderText = [...new Set(text.match(/lorem ipsum|john doe|jane doe|\bitem [1-9]\b|your (headline|text) here|placeholder|TODO|TBD/gi) || [])];
  const headings = all.filter((el) => /^H[1-6]$/.test(el.tagName)).map((el) => +el.tagName[1]);
  const viewport = document.querySelector('meta[name=viewport]')?.content || null;
  const cap = (list) => ({ total: list.length, items: list.slice(0, LIMIT) });

  return {
    width: document.documentElement.clientWidth,
    page: {
      title: document.title || null,
      lang: document.documentElement.lang || null,
      viewport,
      zoomBlocked: /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/i.test(viewport || ''),
      h1Count: headings.filter((h) => h === 1).length,
      skippedHeadingLevel: headings.some((h, i) => i && h - headings[i - 1] > 1),
      horizontalOverflowPx: Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth),
    },
    contrastFails: cap(contrastFails),
    contrastUnmeasured: cap(contrastUnmeasured),
    smallTargets: cap(smallTargets),
    unnamedControls: cap(unnamed),
    imagesWithoutAlt: cap(all.filter((el) => el.tagName === 'IMG' && !el.hasAttribute('alt')).map((el) => el.src.slice(-60))),
    placeholderText,
    controlCount: controls.length,
  };
})()
