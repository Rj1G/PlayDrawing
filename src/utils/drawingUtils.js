// Pure drawing helpers (path banana, brush styles, eraser hit-test, colors).

export const VB = 400; // canvas ka logical size
export const BG = '#FFFFFF';

export const TOOLS = [
  { id: 'pencil', label: 'Pencil', icon: '✏️' },
  { id: 'brush', label: 'Brush', icon: '🖌️' },
  { id: 'crayon', label: 'Crayon', icon: '🖍️' },
  { id: 'marker', label: 'Marker', icon: '🖊️' },
  { id: 'rainbow', label: 'Rainbow', icon: '🌈' },
  { id: 'eraser', label: 'Eraser', icon: '🧽' },
  { id: 'fill', label: 'Fill', icon: '💧' },
];

export const SIZE_MIN = 2;
export const SIZE_MAX = 40;

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function emptyDoc() {
  return { v: 1, bg: BG, strokes: [], fills: {} };
}

export function isDocEmpty(doc) {
  return !doc.strokes.length && !Object.keys(doc.fills).length && doc.bg === BG;
}

const r1 = (n) => Math.round(n * 10) / 10;

// Flat points [x0,y0,x1,y1...] -> smooth SVG path (quadratic midpoints).
export function pointsToPath(pts) {
  const n = pts.length / 2;
  if (n < 1) return '';
  if (n === 1) return `M${r1(pts[0])} ${r1(pts[1])}L${r1(pts[0] + 0.1)} ${r1(pts[1])}`;
  if (n === 2) return `M${r1(pts[0])} ${r1(pts[1])}L${r1(pts[2])} ${r1(pts[3])}`;
  let d = `M${r1(pts[0])} ${r1(pts[1])}`;
  for (let i = 1; i < n - 1; i++) {
    const cx = pts[i * 2];
    const cy = pts[i * 2 + 1];
    const mx = (cx + pts[i * 2 + 2]) / 2;
    const my = (cy + pts[i * 2 + 3]) / 2;
    d += `Q${r1(cx)} ${r1(cy)} ${r1(mx)} ${r1(my)}`;
  }
  d += `L${r1(pts[n * 2 - 2])} ${r1(pts[n * 2 - 1])}`;
  return d;
}

export function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const to = (x) => Math.round(255 * x).toString(16).padStart(2, '0');
  return `#${to(f(0))}${to(f(8))}${to(f(4))}`.toUpperCase();
}

export function hexToHsv(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
  const n = m ? parseInt(m[1], 16) : 0xe53935;
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
  }
  return { h: (Math.round(h * 60) + 360) % 360, s: max ? d / max : 0, v: max };
}

export function hsvToHex(h, s, v) {
  const f = (n) => {
    const k = (n + h / 60) % 6;
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  const to = (x) => Math.round(255 * x).toString(16).padStart(2, '0');
  return `#${to(f(5))}${to(f(3))}${to(f(1))}`.toUpperCase();
}

const pathCache = new WeakMap();
const rainbowCache = new WeakMap();

function pathOf(stroke) {
  let d = pathCache.get(stroke);
  if (d === undefined) {
    d = pointsToPath(stroke.pts);
    pathCache.set(stroke, d);
  }
  return d;
}

function rainbowSegments(stroke) {
  let segs = rainbowCache.get(stroke);
  if (segs) return segs;
  segs = [];
  const n = stroke.pts.length / 2;
  const CH = 3;
  if (n <= 2) {
    segs.push({ d: pathOf(stroke), c: hslToHex(stroke.seed || 0, 90, 55) });
  } else {
    let idx = 0;
    for (let i = 0; i < n - 1; i += CH) {
      const end = Math.min(n - 1, i + CH);
      const sub = stroke.pts.slice(i * 2, end * 2 + 2);
      segs.push({ d: pointsToPath(sub), c: hslToHex(((stroke.seed || 0) + idx * 14) % 360, 90, 55) });
      idx++;
    }
  }
  rainbowCache.set(stroke, segs);
  return segs;
}

// Stroke ko SVG parts me badalta hai: [{d, c, w, o, cap, dash}]
export function strokeParts(s, bg = BG) {
  const w = s.width;
  const col = s.color || bg;
  const op = s.opacity == null ? 1 : s.opacity;
  switch (s.tool) {
    case 'pencil':
      return [{ d: pathOf(s), c: col, w: Math.max(1.5, w * 0.5), o: op, cap: 'round' }];
    case 'marker':
      return [{ d: pathOf(s), c: col, w: w * 1.3, o: op * 0.7, cap: 'square' }];
    case 'crayon':
      return [
        { d: pathOf(s), c: col, w, o: op * 0.55, cap: 'round' },
        { d: pathOf(s), c: col, w: w * 0.85, o: op, cap: 'butt', dash: `${w * 0.25},${w * 0.5}` },
      ];
    case 'rainbow':
      return rainbowSegments(s).map((g) => ({ d: g.d, c: g.c, w, o: op, cap: 'round' }));
    case 'eraser':
      return [{ d: pathOf(s), c: bg, w: w * 1.6, o: 1, cap: 'round' }];
    case 'trail':
      return [{ d: pathOf(s), c: '#7C4DFF', w: w * 1.6, o: 0.25, cap: 'round' }];
    default:
      return [{ d: pathOf(s), c: col, w, o: op, cap: 'round' }];
  }
}

// Eraser (template mode): kya (x,y) ke aas-paas ye stroke hai?
export function strokeNear(stroke, x, y, radius) {
  const reach = radius + (stroke.width || 8) * 0.5;
  const r2 = reach * reach;
  const p = stroke.pts;
  for (let i = 0; i < p.length; i += 2) {
    const dx = p[i] - x;
    const dy = p[i + 1] - y;
    if (dx * dx + dy * dy <= r2) return true;
    if (i + 3 < p.length) {
      const mx = (p[i] + p[i + 2]) / 2 - x;
      const my = (p[i + 1] + p[i + 3]) / 2 - y;
      if (mx * mx + my * my <= r2) return true;
    }
  }
  return false;
}
