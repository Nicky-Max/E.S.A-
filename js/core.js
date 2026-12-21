// Shared calculation code for EMT 5203 stress/strain app. Pure functions, no DOM access.
const D2R = Math.PI / 180;

// 2D stress transformation. Sign convention: tension +, tau_xy +ve when it acts in +y on the +x face,
// theta measured counter-clockwise from the x-axis.
function stress2D(sx, sy, t, thDeg) {
  const avg = (sx + sy) / 2, h = (sx - sy) / 2, R = Math.hypot(h, t);
  const th = thDeg * D2R;
  const sTh = avg + h * Math.cos(2 * th) + t * Math.sin(2 * th);          // normal stress on plane
  const tTh = -h * Math.sin(2 * th) + t * Math.cos(2 * th);               // shear stress on plane (standard sign)
  const thP = 0.5 * Math.atan2(2 * t, sx - sy) / D2R;                     // angle from x to sigma1 axis
  return { avg, R, s1: avg + R, s2: avg - R, tmax: R, thP1: thP, thP2: thP + 90,
           thS: thP - 45, sTh, sTh90: sx + sy - sTh, tTh };
}

// Strain rosette. Strains in microstrain, E in GPa. Gauge angles: rect 0/45/90, delta 0/60/120 (CCW from x).
function rosette(type, e1, e2, e3, E_GPa, nu) {
  let ex, ey, g;
  if (type === 'rect') { ex = e1; ey = e3; g = 2 * e2 - e1 - e3; }
  else { ex = e1; ey = (2 / 3) * (e2 + e3) - e1 / 3; g = (2 / Math.sqrt(3)) * (e2 - e3); }
  const avg = (ex + ey) / 2, R = Math.hypot((ex - ey) / 2, g / 2);
  const thP1 = 0.5 * Math.atan2(g, ex - ey) / D2R;
  const k = E_GPa * 1e-3 / (1 - nu * nu);                     // microstrain -> MPa
  const p1 = avg + R, p2 = avg - R;
  return { ex, ey, g, avg, R, eps1: p1, eps2: p2, thP1, thP2: thP1 + 90, gmax: 2 * R,
    ez: -nu / (1 - nu) * (ex + ey),
    s1: k * (p1 + nu * p2), s2: k * (p2 + nu * p1),
    sx: k * (ex + nu * ey), sy: k * (ey + nu * ex), txy: E_GPa * 1e-3 / (2 * (1 + nu)) * g,
    tmax: (k * (p1 + nu * p2) - k * (p2 + nu * p1)) / 2 };
}
const ANG = { rect: [0, 45, 90], delta: [0, 60, 120] };
function strainAt(r, thDeg) {
  const t = thDeg * D2R;
  return { e: r.avg + (r.ex - r.ey) / 2 * Math.cos(2 * t) + r.g / 2 * Math.sin(2 * t),
           gh: -(r.ex - r.ey) / 2 * Math.sin(2 * t) + r.g / 2 * Math.cos(2 * t) };
}
