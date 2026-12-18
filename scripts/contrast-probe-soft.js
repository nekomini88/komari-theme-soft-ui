/*
 * Komari Soft UI contrast probe (WCAG AA sweep)
 * Inject into browser_exec js().
 *
 * Soft UI cards use gradients, so computed backgroundColor alone would read the
 * page canvas. We combine semi-transparent layers over a conservative base:
 *   light: #EFE7DA (page canvas)  -> dark text contrast is worst-case
 *   dark:  #34271E (lighter card) -> light text contrast is worst-case
 * Colors are resolved through a canvas to support oklch()/lab() tokens.
 * Reports both failing nodes and the lowest passing ratios for auditability.
 */
(() => {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 1;
  const ctx = cv.getContext("2d", { willReadFrequently: true });

  const toRGB = (css) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "#000";
    ctx.fillStyle = css;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], +(d[3] / 255).toFixed(3)];
  };

  const over = (fg, bg) => {
    const a = fg[3];
    return [
      Math.round(fg[0] * a + bg[0] * (1 - a)),
      Math.round(fg[1] * a + bg[1] * (1 - a)),
      Math.round(fg[2] * a + bg[2] * (1 - a)),
      1,
    ];
  };

  const lum = ([r, g, b]) => {
    const f = (v) => {
      v /= 255;
      return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };

  const ratio = (fg, bg) => {
    const l1 = lum(fg), l2 = lum(bg);
    const hi = Math.max(l1, l2), lo = Math.min(l1, l2);
    return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
  };

  const opacityChain = (el) => {
    let op = 1, n = el;
    while (n && n !== document.documentElement) {
      op *= Number(getComputedStyle(n).opacity || 1);
      n = n.parentElement;
    }
    return +op.toFixed(3);
  };

  const effBg = (el) => {
    const chain = [];
    let n = el;
    while (n && n !== document.documentElement) {
      chain.push(n);
      n = n.parentElement;
    }
    const isDark = document.documentElement.classList.contains("dark");
    let bg = isDark ? [52, 39, 30, 1] : [239, 231, 218, 1];
    for (let i = chain.length - 1; i >= 0; i--) {
      if (chain[i] === document.documentElement) continue;
      const c = toRGB(getComputedStyle(chain[i]).backgroundColor);
      if (c[3] > 0) bg = over(c, bg);
    }
    return bg;
  };

  const fails = [];
  const samples = [];
  let checked = 0;

  document.querySelectorAll("body *").forEach((el) => {
    if (el.children.length) return;
    const tag = el.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") return;
    const text = (el.textContent || "").trim();
    if (!text) return;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") return;
    const op = opacityChain(el);
    if (op < 0.05) return;
    checked++;

    const bg = effBg(el);
    const px = toRGB(cs.color);
    const fg = over([px[0], px[1], px[2], +(px[3] * op).toFixed(3)], bg);

    const r = ratio(fg, bg);
    const size = parseFloat(cs.fontSize);
    const bold = parseInt(cs.fontWeight, 10) >= 700;
    const large = size >= 24 || (size >= 18.66 && bold);
    const need = large ? 3 : 4.5;
    const item = {
      text: text.slice(0, 24),
      ratio: r,
      need,
      size: Math.round(size),
      cls: (el.className || "").toString().slice(0, 48),
    };
    samples.push(item);
    if (r < need - 0.02) fails.push(item);
  });

  fails.sort((a, b) => a.ratio - b.ratio);
  samples.sort((a, b) => a.ratio - b.ratio);
  return {
    mode: "sweep",
    state: document.documentElement.classList.contains("dark") ? "dark" : "light",
    checked,
    fails: fails.length,
    worst: fails.slice(0, 10),
    lowest: samples.slice(0, 5),
    byClass: Object.entries(
      fails.reduce((acc, f) => { acc[f.cls] = (acc[f.cls] || 0) + 1; return acc; }, {}),
    ).sort((a, b) => b[1] - a[1]).slice(0, 6),
  };
})();
