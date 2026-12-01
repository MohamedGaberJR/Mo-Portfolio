/**
 * Arc-length uniform cubic Bezier geometry helper for CarKit's V-chevron tire tread tracks.
 */

function evalCubic(p0, p1, p2, p3, t) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;

  return {
    x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
    y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y
  };
}

function evalCubicTangent(p0, p1, p2, p3, t) {
  const u = 1 - t;
  const dx =
    3 * u * u * (p1.x - p0.x) +
    6 * u * t * (p2.x - p1.x) +
    3 * t * t * (p3.x - p2.x);
  const dy =
    3 * u * u * (p1.y - p0.y) +
    6 * u * t * (p2.y - p1.y) +
    3 * t * t * (p3.y - p2.y);
  const len = Math.hypot(dx, dy) || 1;
  return { tx: dx / len, ty: dy / len };
}

function toPointsStr(pts) {
  return pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
}

function sampleUniformTs(p0, p1, p2, p3, steps) {
  const denseCount = 160;
  const table = [{ t: 0, len: 0 }];
  let prev = evalCubic(p0, p1, p2, p3, 0);
  let total = 0;

  for (let i = 1; i <= denseCount; i++) {
    const t = i / denseCount;
    const cur = evalCubic(p0, p1, p2, p3, t);
    total += Math.hypot(cur.x - prev.x, cur.y - prev.y);
    table.push({ t, len: total });
    prev = cur;
  }

  const ts = [];
  for (let s = 0; s < steps; s++) {
    const targetLen = steps === 1 ? total * 0.5 : (s / (steps - 1)) * total;
    let lo = 0;
    let hi = table.length - 1;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (table[mid].len < targetLen) lo = mid;
      else hi = mid;
    }
    const span = table[hi].len - table[lo].len || 1;
    const frac = (targetLen - table[lo].len) / span;
    ts.push(table[lo].t + frac * (table[hi].t - table[lo].t));
  }

  return ts;
}

/**
 * Generates smooth, evenly spaced V-chevron directional tire tread lugs along a cubic Bezier path.
 */
export function buildChevronTireTrack({
  p0,
  p1,
  p2,
  p3,
  steps = 24,
  halfWidth = 22,
  centerGap = 3.2,
  lugLength = 22,
  chevronSweep = 12,
  peakOpacity = 0.48
}) {
  const ts = sampleUniformTs(p0, p1, p2, p3, steps);
  const halfLen = lugLength * 0.5;

  return ts.map((t, index) => {
    const pos = evalCubic(p0, p1, p2, p3, t);
    const { tx, ty } = evalCubicTangent(p0, p1, p2, p3, t);
    const nx = -ty;
    const ny = tx;

    const edgeFade = Math.sin(Math.PI * (steps === 1 ? 0.5 : index / (steps - 1)));
    const opacity = Number((peakOpacity * (0.12 + 0.88 * edgeFade)).toFixed(3));

    const pt = (along, across) => ({
      x: pos.x + tx * along + nx * across,
      y: pos.y + ty * along + ny * across
    });

    const leftLug = toPointsStr([
      pt(halfLen + chevronSweep, centerGap),
      pt(halfLen, halfWidth),
      pt(-halfLen, halfWidth),
      pt(-halfLen + chevronSweep, centerGap)
    ]);

    const rightLug = toPointsStr([
      pt(halfLen + chevronSweep, -centerGap),
      pt(halfLen, -halfWidth),
      pt(-halfLen, -halfWidth),
      pt(-halfLen + chevronSweep, -centerGap)
    ]);

    return { index, leftLug, rightLug, opacity };
  });
}
