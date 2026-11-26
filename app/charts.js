// NationAtlas charts: small dependency-free SVG charts drawn from data.
// Every chart is plain SVG built as a string, so the page needs no library
// and no network request. Colours come from the site palette in style.css
// via currentColor and explicit fills chosen per chart.

const INK = '#17324f';
const MUTED = '#5d7086';
const ACCENT = '#c96a1b';
const ACCENT2 = '#2e7d6b';
const GRID = '#dfe6ee';

// Vertical bars: values = [{label, value}], with a y-axis in compact units.
export function barChart(values, { height = 220, formatValue = (v) => String(v), highlightLast = false } = {}) {
  const max = Math.max(...values.map((v) => v.value), 1);
  const w = 560;
  const padL = 52;
  const padB = 30;
  const padT = 14;
  const plotW = w - padL - 12;
  const plotH = height - padT - padB;
  const slot = plotW / values.length;
  const barW = Math.min(64, slot * 0.58);
  const ticks = 4;
  let grid = '';
  for (let i = 0; i <= ticks; i++) {
    const y = padT + plotH - (plotH * i) / ticks;
    const val = (max * i) / ticks;
    grid += `<line x1="${padL}" y1="${y}" x2="${w - 12}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`
      + `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${formatValue(Math.round(val))}</text>`;
  }
  let bars = '';
  values.forEach((v, i) => {
    const h = Math.max(2, (v.value / max) * plotH);
    const x = padL + slot * i + (slot - barW) / 2;
    const y = padT + plotH - h;
    const fill = highlightLast && i === values.length - 1 ? ACCENT : (i % 2 ? '#3f6d96' : '#2e5a83');
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${fill}">`
      + `<title>${v.label}: ${formatValue(v.value)}</title></rect>`
      + `<text x="${(x + barW / 2).toFixed(1)}" y="${(padT + plotH + 18).toFixed(1)}" text-anchor="middle" font-size="12" fill="${INK}">${v.label}</text>`
      + `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${INK}">${formatValue(v.value)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${height}" role="img" aria-label="Bar chart" style="width:100%;height:auto;display:block">${grid}${bars}</svg>`;
}

// Horizontal ranked bars: values sorted desc already; shows rank, name, value.
export function rankedBars(values, { formatValue = (v) => String(v), limit = 12, barColor = '#2e5a83' } = {}) {
  const rows = values.slice(0, limit);
  const max = Math.max(...rows.map((v) => v.value), 1);
  const rowH = 34;
  const height = rows.length * rowH + 8;
  const w = 560;
  const labelW = 132;
  const valW = 74;
  const plotW = w - labelW - valW - 8;
  let out = '';
  rows.forEach((v, i) => {
    const y = 8 + i * rowH;
    const bw = Math.max(3, (v.value / max) * plotW);
    out += `<text x="0" y="${y + 15}" font-size="12.5" fill="${INK}">${i + 1}. ${v.label}</text>`
      + `<rect x="${labelW}" y="${y + 2}" width="${bw.toFixed(1)}" height="18" rx="3" fill="${i === 0 ? ACCENT : barColor}"/>`
      + `<text x="${labelW + bw + 8}" y="${y + 16}" font-size="12" font-weight="600" fill="${INK}">${formatValue(v.value)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${height}" role="img" aria-label="Ranked bar chart" style="width:100%;height:auto;display:block">${out}</svg>`;
}

// Grouped bars: groups = [{label, values: [a, b, ...]}], seriesLabels = [..].
// Used on the compare page: one group per indicator, one bar per country.
export function groupedBars(groups, seriesLabels, { formatValue = (v) => String(v), height = 260 } = {}) {
  const all = groups.flatMap((g) => g.values);
  const max = Math.max(...all, 1);
  const w = 560;
  const padL = 52;
  const padB = 30;
  const padT = 14;
  const plotW = w - padL - 12;
  const plotH = height - padT - padB;
  const colors = ['#2e5a83', ACCENT, ACCENT2, '#8a5aa8'];
  const slot = plotW / groups.length;
  const barW = Math.min(30, (slot * 0.7) / seriesLabels.length);
  let grid = '';
  for (let i = 0; i <= 4; i++) {
    const y = padT + plotH - (plotH * i) / 4;
    grid += `<line x1="${padL}" y1="${y}" x2="${w - 12}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`
      + `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${formatValue(Math.round((max * i) / 4))}</text>`;
  }
  let bars = '';
  groups.forEach((g, gi) => {
    g.values.forEach((v, si) => {
      const h = Math.max(2, (v / max) * plotH);
      const x = padL + slot * gi + (slot - barW * seriesLabels.length) / 2 + si * barW;
      const y = padT + plotH - h;
      bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${colors[si % colors.length]}"><title>${seriesLabels[si]} — ${g.label}: ${formatValue(v)}</title></rect>`;
    });
    bars += `<text x="${(padL + slot * gi + slot / 2).toFixed(1)}" y="${(padT + plotH + 18).toFixed(1)}" text-anchor="middle" font-size="12" fill="${INK}">${g.label}</text>`;
  });
  const legend = seriesLabels.map((s, i) =>
    `<span class="legend-item"><span class="legend-swatch" style="background:${colors[i % colors.length]}"></span>${s}</span>`).join('');
  return `<div class="chart-legend">${legend}</div>`
    + `<svg viewBox="0 0 ${w} ${height}" role="img" aria-label="Grouped bar chart" style="width:100%;height:auto;display:block">${grid}${bars}</svg>`;
}

// Two-point slope: population 2015 -> 2024, shown as a simple line chart.
export function slopeChart(from, to, { height = 150, formatValue = (v) => String(v) } = {}) {
  const w = 560;
  const padL = 56;
  const padB = 26;
  const padT = 18;
  const plotW = w - padL - 20;
  const plotH = height - padT - padB;
  const max = Math.max(from.value, to.value) * 1.08;
  const min = Math.min(from.value, to.value) * 0.92;
  const yOf = (v) => padT + plotH - ((v - min) / (max - min)) * plotH;
  const x1 = padL;
  const x2 = padL + plotW;
  return `<svg viewBox="0 0 ${w} ${height}" role="img" aria-label="Change from 2015 to 2024" style="width:100%;height:auto;display:block">`
    + `<line x1="${x1}" y1="${yOf(from.value).toFixed(1)}" x2="${x2}" y2="${yOf(to.value).toFixed(1)}" stroke="${ACCENT}" stroke-width="3" stroke-linecap="round"/>`
    + `<circle cx="${x1}" cy="${yOf(from.value).toFixed(1)}" r="5" fill="${ACCENT}"/>`
    + `<circle cx="${x2}" cy="${yOf(to.value).toFixed(1)}" r="5" fill="${ACCENT}"/>`
    + `<text x="${x1}" y="${(yOf(from.value) - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${formatValue(from.value)}</text>`
    + `<text x="${x2}" y="${(yOf(to.value) - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${formatValue(to.value)}</text>`
    + `<text x="${x1}" y="${height - 6}" text-anchor="middle" font-size="12" fill="${MUTED}">${from.label}</text>`
    + `<text x="${x2}" y="${height - 6}" text-anchor="middle" font-size="12" fill="${MUTED}">${to.label}</text>`
    + `</svg>`;
}
