// Pure geometry helpers: shapes -> dense polygons, hit testing, visible outlines.
// Koi React Native import nahi hai, isliye node me bhi test ho sakta hai.
const STEP = 2.5;
const D2R = Math.PI / 180;

const pairs = (flat) => {
  const o = [];
  for (let i = 0; i + 1 < flat.length; i += 2) o.push([flat[i], flat[i + 1]]);
  return o;
};

function rotate(pts, cx, cy, a) {
  if (!a) return pts;
  const c = Math.cos(a * D2R);
  const s = Math.sin(a * D2R);
  return pts.map(([x, y]) => {
    const dx = x - cx;
    const dy = y - cy;
    return [cx + dx * c - dy * s, cy + dx * s + dy * c];
  });
}

function densify(pts) {
  const out = [];
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[(i + 1) % n];
    const k = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / STEP));
    for (let j = 0; j < k; j++) {
      const t = j / k;
      out.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]);
    }
  }
  return out;
}

function ellipsePts(cx, cy, rx, ry, a) {
  const per = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2);
  const n = Math.max(24, Math.ceil(per / STEP));
  const pts = [];
  for (let i = 0; i < n; i++) {
    const t = (2 * Math.PI * i) / n;
    pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
  }
  return rotate(pts, cx, cy, a);
}

function rectPts(x, y, w, h, rr, a) {
  const r = Math.min(rr || 0, w / 2, h / 2);
  let pts = [];
  if (r <= 0) {
    pts = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  } else {
    const corners = [
      [x + w - r, y + r, -90],
      [x + w - r, y + h - r, 0],
      [x + r, y + h - r, 90],
      [x + r, y + r, 180],
    ];
    corners.forEach(([cx, cy, a0]) => {
      for (let i = 0; i <= 8; i++) {
        const t = (a0 + (90 * i) / 8) * D2R;
        pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
      }
    });
  }
  return densify(rotate(pts, x + w / 2, y + h / 2, a));
}

function splinePts(c) {
  const n = c.length;
  const out = [];
  for (let i = 0; i < n; i++) {
    const p0 = c[(i - 1 + n) % n];
    const p1 = c[i];
    const p2 = c[(i + 1) % n];
    const p3 = c[(i + 2) % n];
    const k = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / STEP));
    for (let j = 0; j < k; j++) {
      const t = j / k;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (a, b, c2, d) =>
        0.5 * (2 * b + (-a + c2) * t + (2 * a - 5 * b + 4 * c2 - d) * t2 + (-a + 3 * b - 3 * c2 + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  return out;
}

const polyCache = new WeakMap();
export function shapeToPoly(s) {
  let p = polyCache.get(s);
  if (p) return p;
  switch (s.t) {
    case 'c': p = ellipsePts(s.x, s.y, s.r, s.r, 0); break;
    case 'e': p = ellipsePts(s.x, s.y, s.rx, s.ry, s.a || 0); break;
    case 'r': p = rectPts(s.x, s.y, s.w, s.h, s.rr, s.a || 0); break;
    case 'p': p = densify(pairs(s.pts)); break;
    case 's': p = splinePts(pairs(s.pts)); break;
    default: p = [];
  }
  polyCache.set(s, p);
  return p;
}

export function pointInPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function bbox(poly) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  poly.forEach(([x, y]) => {
    if (x < x0) x0 = x;
    if (y < y0) y0 = y;
    if (x > x1) x1 = x;
    if (y > y1) y1 = y;
  });
  return [x0, y0, x1, y1];
}

const f1 = (n) => Math.round(n * 10) / 10;
const renderCache = new Map();

// Template ke liye fill polygons + "visible outline" (jo hissa upar wali shape ke neeche chhup jata hai wo nahi banta).
export function getRender(template) {
  const hit = renderCache.get(template.id);
  if (hit) return hit;
  const polys = template.shapes.map(shapeToPoly);
  const boxes = polys.map(bbox);
  const fills = polys.map((pl) => pl.map((p) => `${f1(p[0])},${f1(p[1])}`).join(' '));
  let d = '';
  const emit = (run, close) => {
    if (run.length < 2) return;
    d += `M${f1(run[0][0])} ${f1(run[0][1])}`;
    for (let k = 1; k < run.length; k++) d += `L${f1(run[k][0])} ${f1(run[k][1])}`;
    if (close) d += 'Z';
  };
  polys.forEach((pl, i) => {
    const n = pl.length;
    const hidden = pl.map((p) => {
      for (let j = i + 1; j < polys.length; j++) {
        const b = boxes[j];
        if (p[0] < b[0] || p[0] > b[2] || p[1] < b[1] || p[1] > b[3]) continue;
        if (pointInPoly(p[0], p[1], polys[j])) return true;
      }
      return false;
    });
    const first = hidden.indexOf(true);
    if (first < 0) {
      emit(pl, true);
      return;
    }
    let run = [];
    for (let k = 1; k <= n; k++) {
      const idx = (first + k) % n;
      if (!hidden[idx]) run.push(pl[idx]);
      else {
        emit(run, false);
        run = [];
      }
    }
    emit(run, false);
  });
  const out = { id: template.id, fills, outline: d, linesD: template.lines || '', labels: template.labels || [], polys, boxes, count: polys.length };
  renderCache.set(template.id, out);
  return out;
}

// Tap point (400x400 space) ke neeche sabse upar wali region ka index; -1 agar koi nahi.
export function hitRegion(render, x, y) {
  for (let i = render.polys.length - 1; i >= 0; i--) {
    const b = render.boxes[i];
    if (x < b[0] || x > b[2] || y < b[1] || y > b[3]) continue;
    if (pointInPoly(x, y, render.polys[i])) return i;
  }
  return -1;
}
