// Shape helpers: sab templates in se banti hain.
export const C = (x, y, r) => ({ t: 'c', x, y, r });
export const E = (x, y, rx, ry, a = 0) => ({ t: 'e', x, y, rx, ry, a });
export const R = (x, y, w, h, rr = 0, a = 0) => ({ t: 'r', x, y, w, h, rr, a });
export const P = (...pts) => ({ t: 'p', pts: pts.flat() });
export const S = (...pts) => ({ t: 's', pts: pts.flat() });

export const arc = (cx, cy, r, a0, a1, step = 6) => {
  const pts = [];
  const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / step));
  for (let i = 0; i <= n; i++) {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    pts.push(cx + r * Math.cos(a), cy + r * Math.sin(a));
  }
  return pts;
};
export const star = (cx, cy, ro, ri, n = 5) => {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? ri : ro;
    const a = ((-90 + (i * 180) / n) * Math.PI) / 180;
    pts.push(cx + r * Math.cos(a), cy + r * Math.sin(a));
  }
  return pts;
};
export const ring = (cx, cy, n, dist, rx, ry) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i * 360) / n;
    const r = (a * Math.PI) / 180;
    return E(cx + dist * Math.cos(r), cy + dist * Math.sin(r), rx, ry, a);
  });
export const hatch = (cx, cy, rx, ry, ang, gap) => {
  const a = (ang * Math.PI) / 180;
  const dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
  const A = (dx / rx) ** 2 + (dy / ry) ** 2;
  let d = '';
  for (let k = -Math.max(rx, ry); k <= Math.max(rx, ry); k += gap) {
    const B = 2 * k * ((nx * dx) / rx ** 2 + (ny * dy) / ry ** 2);
    const Cc = k * k * ((nx / rx) ** 2 + (ny / ry) ** 2) - 1;
    const disc = B * B - 4 * A * Cc;
    if (disc <= 0) continue;
    const t1 = (-B - Math.sqrt(disc)) / (2 * A);
    const t2 = (-B + Math.sqrt(disc)) / (2 * A);
    const p = (t) => `${(cx + k * nx + t * dx).toFixed(1)} ${(cy + k * ny + t * dy).toFixed(1)}`;
    d += `M${p(t1)}L${p(t2)}`;
  }
  return d;
};
export const crescent = (cx, cy, r, ix, iy, ir) => {
  const N = 120;
  const outer = [];
  const inner = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    outer.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    inner.push([ix + ir * Math.cos(a), iy + ir * Math.sin(a)]);
  }
  const keepO = outer.map(([x, y]) => Math.hypot(x - ix, y - iy) > ir);
  const keepI = inner.map(([x, y]) => Math.hypot(x - cx, y - cy) < r);
  const arcOf = (pts, keep) => {
    let s = 0;
    for (let i = 0; i < N; i++) if (keep[i] && !keep[(i - 1 + N) % N]) { s = i; break; }
    const out = [];
    for (let k = 0; k < N; k++) { const i = (s + k) % N; if (keep[i]) out.push(pts[i]); else if (out.length) break; }
    return out;
  };
  const o = arcOf(outer, keepO);
  let n = arcOf(inner, keepI);
  const end = o[o.length - 1];
  const dFirst = Math.hypot(n[0][0] - end[0], n[0][1] - end[1]);
  const dLast = Math.hypot(n[n.length - 1][0] - end[0], n[n.length - 1][1] - end[1]);
  if (dLast < dFirst) n = n.reverse();
  return [...o, ...n].flat();
};

export const heartPts = (cx, cy, k) => {
  const pts = [];
  for (let i = 0; i < 72; i++) {
    const t = (i / 72) * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    pts.push(cx + x * k, cy - y * k);
  }
  return pts;
};

export const T = (id, name, shapes, lines = '') => ({ id, name, shapes, lines });
export const flat = (...a) => a.flat();


export const eyes = (cx, cy, dx, r = 12) => [C(cx - dx, cy, r), C(cx + dx, cy, r)];
export const wheel = (x, y, r) => [C(x, y, r), C(x, y, r * 0.42)];
export const tri = (cx, cy, w, h) => P(cx - w / 2, cy + h / 2, cx + w / 2, cy + h / 2, cx, cy - h / 2);

// Polyline ko moti patti (polygon) bana deta hai - numbers, gardan, trunk ke liye.
export const thick = (pts, w) => {
  const p = [];
  for (let i = 0; i + 1 < pts.length; i += 2) p.push([pts[i], pts[i + 1]]);
  const n = p.length;
  const h = w / 2;
  const left = [], right = [];
  let a0 = 0, aEnd = 0;
  for (let i = 0; i < n; i++) {
    const a = i === 0 ? p[0] : p[i - 1];
    const b = i === n - 1 ? p[n - 1] : p[i + 1];
    let tx = b[0] - a[0], ty = b[1] - a[1];
    const L = Math.hypot(tx, ty) || 1;
    tx /= L; ty /= L;
    const nx = -ty, ny = tx;
    left.push([p[i][0] + nx * h, p[i][1] + ny * h]);
    right.push([p[i][0] - nx * h, p[i][1] - ny * h]);
    if (i === 0) a0 = Math.atan2(ny, nx);
    if (i === n - 1) aEnd = Math.atan2(ny, nx);
  }
  const out = left.slice();
  for (let k = 1; k < 8; k++) {
    const ang = aEnd - (Math.PI * k) / 8;
    out.push([p[n - 1][0] + h * Math.cos(ang), p[n - 1][1] + h * Math.sin(ang)]);
  }
  right.reverse().forEach((q) => out.push(q));
  for (let k = 1; k < 8; k++) {
    const ang = a0 + Math.PI - (Math.PI * k) / 8;
    out.push([p[0][0] + h * Math.cos(ang), p[0][1] + h * Math.sin(ang)]);
  }
  return out.flat();
};
