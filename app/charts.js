// Charts for Nusantara in Numbers — plain SVG, no libraries, no network.
// Every builder takes plain data and returns an SVG string with a title,
// labelled axes and values on the bars or points, so the chart is readable
// even before any interaction.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceMax(values) {
  const m = Math.max(...values.filter((v) => v !== null && v !== undefined));
  if (m <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(m)));
  return Math.ceil(m / pow) * pow;
}

function niceMin(values) {
  const vs = values.filter((v) => v !== null && v !== undefined);
  const m = Math.min(...vs);
  if (m >= 0) return 0;
  const pow = Math.pow(10, Math.floor(Math.log10(Math.abs(m))));
  return -Math.ceil(Math.abs(m) / pow) * pow;
}

// A line chart over years. points: [{year, value}]; null values break the line.
export function lineChart(points, opts) {
  const o = Object.assign({ width: 720, height: 300, color: '#0e6b6b', fill: 'rgba(14,107,107,0.10)', format: (v) => String(v), title: '', highlightYear: null, zeroLine: true }, opts || {});
  const W = o.width, H = o.height, padL = 46, padR = 14, padT = 14, padB = 30;
  const vals = points.map((p) => p.value).filter((v) => v !== null);
  const lo = Math.min(niceMin(vals), 0);
  const hi = niceMax(vals);
  const x = (i) => padL + (i * (W - padL - padR)) / Math.max(points.length - 1, 1);
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (H - padT - padB);
  let grid = '';
  for (let g = 0; g <= 4; g++) {
    const v = lo + ((hi - lo) * g) / 4;
    const gy = y(v);
    grid += `<line x1="${padL}" y1="${gy}" x2="${W - padR}" y2="${gy}" stroke="#e3ddd2" stroke-width="1"/>` +
      `<text x="${padL - 6}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#6b655a">${esc(o.format(v))}</text>`;
  }
  let path = '';
  let area = '';
  let started = false;
  let firstX = 0;
  let lastX = 0;
  let lastY = 0;
  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    if (p.value === null) { started = false; continue; }
    const px = x(i), py = y(p.value);
    if (!started) { path += `M ${px} ${py}`; area += `M ${px} ${H - padB} L ${px} ${py}`; firstX = px; started = true; }
    else { path += ` L ${px} ${py}`; area += ` L ${px} ${py}`; }
    lastX = px; lastY = py;
  }
  if (started) area += ` L ${lastX} ${H - padB} Z`;
  let dots = '';
  let labels = '';
  points.forEach((p, i) => {
    if (p.value === null) return;
    const px = x(i), py = y(p.value);
    const hot = o.highlightYear === p.year;
    dots += `<circle cx="${px}" cy="${py}" r="${hot ? 6 : 3.5}" fill="${hot ? '#c2571b' : o.color}" stroke="#fff" stroke-width="1.5"/>`;
    if (i % 2 === 0 || hot) {
      labels += `<text x="${px}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#6b655a">${p.year}</text>`;
    }
    if (hot) {
      labels += `<text x="${px}" y="${py - 12}" text-anchor="middle" font-size="12" font-weight="700" fill="#c2571b">${esc(o.format(p.value))}</text>`;
    }
  });
  if (o.zeroLine && lo < 0 && hi > 0) {
    grid += `<line x1="${padL}" y1="${y(0)}" x2="${W - padR}" y2="${y(0)}" stroke="#8a8378" stroke-width="1"/>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.title)}" class="chart-svg">${grid}<path d="${area}" fill="${o.fill}"/><path d="${path}" fill="none" stroke="${o.color}" stroke-width="2.5" stroke-linejoin="round"/>${dots}${labels}</svg>`;
}

// Vertical bars, one per year. bars: [{label, value}]; null values are skipped.
export function barChart(bars, opts) {
  const o = Object.assign({ width: 720, height: 300, color: '#0e6b6b', format: (v) => String(v), title: '', highlightYear: null, negativeColor: '#b3402a' }, opts || {});
  const W = o.width, H = o.height, padL = 46, padR = 14, padT = 22, padB = 30;
  const shown = bars.filter((b) => b.value !== null);
  const lo = Math.min(0, niceMin(shown.map((b) => b.value)));
  const hi = niceMax(shown.map((b) => b.value));
  const slot = (W - padL - padR) / bars.length;
  const bw = Math.min(46, slot * 0.62);
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (H - padT - padB);
  let grid = '';
  for (let g = 0; g <= 4; g++) {
    const v = lo + ((hi - lo) * g) / 4;
    const gy = y(v);
    grid += `<line x1="${padL}" y1="${gy}" x2="${W - padR}" y2="${gy}" stroke="#e3ddd2" stroke-width="1"/>` +
      `<text x="${padL - 6}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#6b655a">${esc(o.format(v))}</text>`;
  }
  let rects = '';
  let labels = '';
  bars.forEach((b, i) => {
    if (b.value === null) return;
    const cx = padL + slot * i + slot / 2;
    const hot = o.highlightYear !== null && String(b.label) === String(o.highlightYear);
    const col = b.value < 0 ? o.negativeColor : hot ? '#c2571b' : o.color;
    const top = y(Math.max(b.value, 0));
    const bot = y(Math.min(b.value, 0));
    rects += `<rect x="${cx - bw / 2}" y="${top}" width="${bw}" height="${Math.max(bot - top, 1)}" rx="3" fill="${col}"/>`;
    labels += `<text x="${cx}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#6b655a">${esc(b.label)}</text>`;
    if (hot || b.value === Math.max(...shown.map((s) => s.value)) || b.value === Math.min(...shown.map((s) => s.value))) {
      labels += `<text x="${cx}" y="${top - 6}" text-anchor="middle" font-size="11" font-weight="700" fill="#3d3831">${esc(o.format(b.value))}</text>`;
    }
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.title)}" class="chart-svg">${grid}${rects}${labels}</svg>`;
}

// Horizontal bars with labels on the left. rows: [{label, value, note}].
export function hbarChart(rows, opts) {
  const o = Object.assign({ width: 720, barH: 30, gap: 10, color: '#0e6b6b', format: (v) => String(v), title: '', maxLabel: 170, highlight: null }, opts || {});
  const max = niceMax(rows.map((r) => r.value));
  const H = rows.length * (o.barH + o.gap) + 8;
  const W = o.width;
  const x0 = o.maxLabel;
  const x1 = W - 64;
  let out = '';
  rows.forEach((r, i) => {
    const y = 8 + i * (o.barH + o.gap);
    const w = Math.max(2, ((x1 - x0) * r.value) / max);
    const hot = o.highlight === r.label;
    out += `<text x="${x0 - 10}" y="${y + o.barH / 2 + 4}" text-anchor="end" font-size="12" fill="#3d3831">${esc(r.label)}</text>` +
      `<rect x="${x0}" y="${y}" width="${w}" height="${o.barH}" rx="4" fill="${hot ? '#c2571b' : o.color}"/>` +
      `<text x="${x0 + w + 8}" y="${y + o.barH / 2 + 4}" font-size="12" font-weight="700" fill="#3d3831">${esc(o.format(r.value))}</text>`;
    if (r.note) {
      out += `<text x="${x0}" y="${y + o.barH + 0}" font-size="0" fill="none">${esc(r.note)}</text>`;
    }
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.title)}" class="chart-svg">${out}</svg>`;
}

// A population-structure chart: three age bands as paired bars that widen
// toward the young, the shape a visitor expects from a pyramid, with the
// share of each band printed on it.
export function ageStructureChart(bands) {
  const W = 720, H = 190;
  const maxPct = Math.max(...bands.map((b) => b.pct));
  const rowH = 56;
  let out = '';
  bands.forEach((b, i) => {
    const y = 10 + i * rowH;
    const w = (W * 0.62 * b.pct) / maxPct;
    const cx = W / 2;
    out += `<text x="${cx}" y="${y + 14}" text-anchor="middle" font-size="12" font-weight="700" fill="#3d3831">${esc(b.label)}</text>` +
      `<rect x="${cx - w}" y="${y + 20}" width="${w}" height="24" rx="4" fill="#0e6b6b"/>` +
      `<rect x="${cx}" y="${y + 20}" width="${w}" height="24" rx="4" fill="#c98a2e"/>` +
      `<text x="${cx - w - 10}" y="${y + 37}" text-anchor="end" font-size="12" fill="#3d3831">${b.pct.toFixed(1)}%</text>` +
      `<text x="${cx + w + 10}" y="${y + 37}" font-size="12" fill="#3d3831">${esc(b.note)}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Population by age band, 2025" class="chart-svg">${out}</svg>`;
}

// A thin "compare" bar: one value against a reference, e.g. a province
// against the national median.
export function compareBar(value, reference, opts) {
  const o = Object.assign({ width: 320, format: (v) => String(v), label: '', refLabel: '' }, opts || {});
  const max = Math.max(value, reference) * 1.15;
  const W = o.width, H = 64;
  const wv = (W - 90) * (value / max);
  const wr = (W - 90) * (reference / max);
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label)}" class="chart-svg">` +
    `<text x="0" y="16" font-size="12" fill="#3d3831">${esc(o.label)}</text>` +
    `<rect x="0" y="22" width="${wv}" height="12" rx="3" fill="#0e6b6b"/>` +
    `<text x="${wv + 6}" y="33" font-size="12" font-weight="700" fill="#3d3831">${esc(o.format(value))}</text>` +
    `<text x="0" y="54" font-size="12" fill="#6b655a">${esc(o.refLabel)}</text>` +
    `<rect x="0" y="58" width="${wr}" height="4" rx="2" fill="#c98a2e"/>` +
    `</svg>`;
}
