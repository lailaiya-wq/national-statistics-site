// NationAtlas charts — small pure-SVG builders, no libraries, no network.
// Every function returns an SVG string; views drop it into the page.

import { REGIONS } from './data.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Horizontal bars: rows of {label, value, color, note}. Label left, bar, value right.
export function hbarChart(rows, { width = 560, rowH = 30, max = null, fmt = (v) => String(v) } = {}) {
  const top = Math.max(...rows.map((r) => r.value));
  const scale = max ?? top;
  const labelW = 118;
  const valueW = 74;
  const barW = width - labelW - valueW;
  const height = rows.length * rowH + 8;
  let out = `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="bar chart">`;
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const w = Math.max(2, (r.value / scale) * barW);
    out += `<text x="0" y="${y + 15}" font-size="12" fill="#33414d">${esc(r.label)}</text>`;
    out += `<rect x="${labelW}" y="${y + 3}" width="${w}" height="16" rx="3" fill="${r.color || '#0e7c7b'}"/>`;
    out += `<text x="${labelW + w + 6}" y="${y + 15}" font-size="12" font-weight="700" fill="#0e2a3f">${esc(fmt(r.value))}</text>`;
    if (r.note) out += `<text x="${labelW + w + 6}" y="${y + 15}" font-size="11" fill="#7a8794"></text>`;
  });
  return out + '</svg>';
}

// Vertical bars: columns of {label, value, color}. Good for a top-5 ranking.
export function vbarChart(rows, { width = 560, height = 220, fmt = (v) => String(v) } = {}) {
  const top = Math.max(...rows.map((r) => r.value));
  const n = rows.length;
  const gap = 14;
  const colW = (width - gap * (n + 1)) / n;
  const base = height - 26;
  const plotH = base - 24;
  let out = `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="column chart">`;
  rows.forEach((r, i) => {
    const x = gap + i * (colW + gap);
    const h = Math.max(2, (r.value / top) * plotH);
    out += `<rect x="${x}" y="${base - h}" width="${colW}" height="${h}" rx="3" fill="${r.color || '#2f5d8a'}"/>`;
    out += `<text x="${x + colW / 2}" y="${base - h - 5}" font-size="12" font-weight="700" text-anchor="middle" fill="#0e2a3f">${esc(fmt(r.value))}</text>`;
    out += `<text x="${x + colW / 2}" y="${height - 8}" font-size="11" text-anchor="middle" fill="#33414d">${esc(r.label)}</text>`;
  });
  return out + '</svg>';
}

// Stylised world map: one dot per country, sized by population, coloured by
// region. Equirectangular projection of the centroid lat/lon. With dark:true
// the panel is deep navy (for the dark map card on the home page): the
// graticule turns faint white and the labels go pale so they stay legible.
export function dotMap(countries, { width = 760, height = 340, dark = false } = {}) {
  const px = (lon) => ((lon + 180) / 360) * width;
  const py = (lat) => ((90 - lat) / 180) * height;
  const bg = dark ? '#14344e' : '#dcebf0';
  const grid = dark ? 'rgba(255,255,255,0.13)' : '#ffffff';
  const labelFill = dark ? '#e8eef2' : '#33414d';
  let out = `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="world map of countries">`;
  out += `<rect x="0" y="0" width="${width}" height="${height}" rx="10" fill="${bg}"/>`;
  // Faint graticule so the map reads as a map.
  for (let lon = -150; lon <= 150; lon += 30) {
    out += `<line x1="${px(lon)}" y1="0" x2="${px(lon)}" y2="${height}" stroke="${grid}" stroke-width="1" opacity="0.7"/>`;
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    out += `<line x1="0" y1="${py(lat)}" x2="${width}" y2="${py(lat)}" stroke="${grid}" stroke-width="1" opacity="0.7"/>`;
  }
  for (const c of countries) {
    const r = 3 + Math.sqrt(c.pop) * 0.55;
    out += `<circle cx="${px(c.lon).toFixed(1)}" cy="${py(c.lat).toFixed(1)}" r="${r.toFixed(1)}" fill="${REGIONS[c.region]}" fill-opacity="0.88" stroke="#ffffff" stroke-width="1"><title>${esc(c.name)} — ${c.pop} million people</title></circle>`;
  }
  // Label the biggest countries so the map reads as a map, not just dots.
  // Most labels sit right of the dot; Pakistan and India sit above / below
  // theirs, because the two big dots touch and side labels would collide.
  // Labels carry a pale halo so they stay legible over the dots.
  const LABELS = [
    { code: 'USA', dx: 1, dy: 4, anchor: 'start' },
    { code: 'BRA', dx: 1, dy: 4, anchor: 'start' },
    { code: 'NGA', dx: 1, dy: 4, anchor: 'start' },
    { code: 'RUS', dx: 1, dy: 4, anchor: 'start' },
    { code: 'PAK', dx: 0, dy: -1, anchor: 'middle' },
    { code: 'IND', dx: 0, dy: 1, anchor: 'middle' },
    { code: 'CHN', dx: 1, dy: 4, anchor: 'start' },
    { code: 'IDN', dx: 1, dy: 4, anchor: 'start' },
  ];
  for (const { code, dx, dy, anchor } of LABELS) {
    const c = countries.find((x) => x.code === code);
    if (!c) continue;
    const r = 3 + Math.sqrt(c.pop) * 0.55;
    const x = dx === 0 ? px(c.lon) : px(c.lon) + r + 5;
    const y = dy === 1 ? py(c.lat) + r + 14 : dy === -1 ? py(c.lat) - r - 7 : py(c.lat) + 4;
    out += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="11" text-anchor="${anchor}" fill="${labelFill}" stroke="${bg}" stroke-width="3" paint-order="stroke">${esc(c.name)}</text>`;
  }
  out += '</svg>';
  return out;
}

// Grouped bars for the compare page: one group per indicator, one bar per
// country. Values are normalised per indicator so different units share a row.
export function groupBars(countries, ind, { width = 560, rowH = 34, fmt } = {}) {
  const top = Math.max(...countries.map((c) => c[ind.key]));
  const labelW = 110;
  const valueW = 96;
  const barW = width - labelW - valueW;
  const height = countries.length * rowH + 8;
  let out = `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="comparison bars">`;
  countries.forEach((c, i) => {
    const y = 8 + i * rowH;
    const w = Math.max(2, (c[ind.key] / top) * barW);
    out += `<text x="0" y="${y + 16}" font-size="12" fill="#33414d">${esc(c.name)}</text>`;
    out += `<rect x="${labelW}" y="${y + 4}" width="${w}" height="17" rx="3" fill="${REGIONS[c.region]}"/>`;
    out += `<text x="${labelW + w + 6}" y="${y + 17}" font-size="12" font-weight="700" fill="#0e2a3f">${esc(fmt(c[ind.key]))}</text>`;
  });
  return out + '</svg>';
}

// Five-year line chart: values in year order, with an area fill, dots on
// each year, and the first/last values labelled. Used for the country-page
// trends (GDP, population) and the indicator pages.
export function lineChart(values, years, { width = 340, height = 150, color = '#0e7c7b', fmt = (v) => String(v) } = {}) {
  const padL = 46, padR = 46, padT = 14, padB = 20;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const x = (i) => padL + (i / (values.length - 1)) * plotW;
  const y = (v) => padT + (1 - (v - min) / span) * plotH;
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  let out = `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="five-year trend chart">`;
  out += `<polygon points="${padL},${y(values[0]).toFixed(1)} ${pts} ${x(values.length - 1).toFixed(1)},${(padT + plotH).toFixed(1)} ${padL},${(padT + plotH).toFixed(1)}" fill="${color}" fill-opacity="0.12"/>`;
  out += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  values.forEach((v, i) => {
    out += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2"/>`;
    out += `<text x="${x(i).toFixed(1)}" y="${(padT + plotH + 15).toFixed(1)}" font-size="10" text-anchor="middle" fill="#6b7a88">${years[i]}</text>`;
  });
  out += `<text x="${(padL - 6).toFixed(1)}" y="${y(values[0]).toFixed(1) + 4}" font-size="11" font-weight="700" text-anchor="end" fill="#0e2a3f">${esc(fmt(values[0]))}</text>`;
  out += `<text x="${(x(values.length - 1) + 6).toFixed(1)}" y="${y(values[values.length - 1]).toFixed(1) + 4}" font-size="11" font-weight="700" fill="#0e2a3f">${esc(fmt(values[values.length - 1]))}</text>`;
  return out + '</svg>';
}

// A single indicator row for a country page: value bar against the world
// median, with the rank called out.
export function vsMedianBar(value, median, max, color) {
  const w = 220;
  const vw = Math.max(2, (value / max) * w);
  const mw = Math.max(2, (median / max) * w);
  return `<svg viewBox="0 0 ${w} 26" width="${w}" height="26" role="img" aria-label="value against world median">`
    + `<rect x="0" y="5" width="${w}" height="12" rx="3" fill="#e7edf1"/>`
    + `<rect x="0" y="5" width="${vw}" height="12" rx="3" fill="${color}"/>`
    + `<line x1="${mw}" y1="2" x2="${mw}" y2="20" stroke="#0e2a3f" stroke-width="2"/>`
    + '</svg>';
}
