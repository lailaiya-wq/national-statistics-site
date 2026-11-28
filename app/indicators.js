// NationAtlas indicator pages — one page per indicator, plus the index.
// An indicator page shows the top 10, then every country ranked, with the
// source and year up front and one paragraph saying what the figure means.

import { ALL, INDICATORS, REGIONS, medianOf } from './data.js';
import { hbarChart } from './charts.js';
import { fmt } from './views.js';

function fmtVal(v, ind) {
  if (ind.unit === 'int$') return fmt(v, ind) + ' int$';
  return fmt(v, ind) + (ind.unit === 'million' ? ' m' : ' ' + ind.unit);
}

// One plain sentence per indicator: what it measures, and why a reader
// looking up a country would care.
const EXPLAINERS = {
  pop: 'How many people live in the country — the denominator behind almost every other figure here.',
  gdp: 'The size of the whole economy in current US dollars: what the country produces in a year.',
  gdppp: 'Income per person adjusted for what money buys locally — the closest single number to living standards.',
  life: 'How long a newborn can expect to live — the headline number for a population’s health.',
  medage: 'The age that splits the population in half: below 20 the country is young and growing, above 40 it is ageing.',
  urban: 'The share of people living in towns and cities, where services, jobs and housing are concentrated.',
  co2: 'Carbon dioxide emitted per person in a year — the climate footprint of how the country lives and produces.',
  net: 'The share of people who used the internet — who can reach online services, schooling and work.',
  lit: 'The share of adults who can read and write — the base for schooling, jobs and civic life.',
  renew: 'The share of electricity generated from renewables — how fast the power system is leaving fossil fuels.',
  unemp: 'The share of the labour force without work but available for it — the headline number for the jobs market.',
  hdi: 'The UNDP index blending health, schooling and income into one number from 0 to 1.',
};

export function renderIndicators() {
  const cards = INDICATORS.map((ind) => {
    const sorted = [...ALL].sort((a, b) => (ind.higher === 'smaller' ? a[ind.key] - b[ind.key] : b[ind.key] - a[ind.key]));
    const top = sorted[0];
    return `<div class="card ind-card">
      <h2><a href="#/indicator/${ind.key}">${ind.label}</a></h2>
      <p class="small muted" style="margin-top:0">${ind.source}, ${ind.year}</p>
      <p>${EXPLAINERS[ind.key]}</p>
      <p class="ind-top">Top: <a href="#/country/${top.code}">${top.name}</a> — <strong>${fmtVal(top[ind.key], ind)}</strong></p>
      <p class="small"><a href="#/indicator/${ind.key}">See all ${ALL.length} countries →</a></p>
    </div>`;
  }).join('');

  return `
  <p class="eyebrow">Indicators</p>
  <h1>Twelve ways to measure a country</h1>
  <p class="lede">Every indicator in this atlas has its own page: the leaders, the full
  ranking of all ${ALL.length} countries, and what the number means. Each
  figure carries its source and year.</p>
  <div class="grid2">${cards}</div>`;
}

export function renderIndicator(key) {
  const ind = INDICATORS.find((i) => i.key === key);
  if (!ind) return `<h1>Indicator not found</h1><p><a href="#/indicators">Back to all indicators →</a></p>`;
  const sorted = [...ALL].sort((a, b) => (ind.higher === 'smaller' ? a[ind.key] - b[ind.key] : b[ind.key] - a[ind.key]));
  const top10 = sorted.slice(0, 10).map((c) => ({ label: c.name, value: c[ind.key], color: REGIONS[c.region] }));
  const med = medianOf(ind.key);
  const byValue = [...ALL].sort((a, b) => a[ind.key] - b[ind.key]);
  const lo = byValue[0];
  const hi = byValue[byValue.length - 1];

  return `
  <p class="eyebrow">Indicator · ${ind.source}, ${ind.year}</p>
  <h1>${ind.label}</h1>
  <p class="lede">${EXPLAINERS[ind.key]} ${ind.higher === 'smaller' ? 'Lower is better here.' : ind.higher === 'bigger' ? 'Higher is better here.' : 'There is no better or worse — it describes the population.'}</p>
  <p class="small">Across the ${ALL.length} countries: world median ${fmtVal(med, ind)} · from ${fmtVal(lo[ind.key], ind)} (${lo.name}) to ${fmtVal(hi[ind.key], ind)} (${hi.name}).</p>
  <div class="card"><h2>Top 10</h2>
    ${hbarChart(top10, { fmt: (v) => fmtVal(v, ind) })}
  </div>
  <div class="card"><h2>All ${ALL.length} countries</h2>
    <div class="tablewrap"><table class="data">
      <thead><tr><th>#</th><th>Country</th><th>Region</th><th>${ind.label} (${ind.year})</th></tr></thead>
      <tbody>${sorted.map((c, i) => `<tr><td>${i + 1}</td><td class="name"><a href="#/country/${c.code}">${c.name}</a></td><td>${c.region}</td><td>${fmtVal(c[ind.key], ind)}</td></tr>`).join('')}</tbody>
    </table></div>
    <p class="muted">${ind.label}, ${ind.year}, ${ind.source}. Ranks are out of the ${ALL.length} countries in this atlas.</p>
    <p class="small" style="margin:12px 0 0"><a href="#/indicators">All indicators →</a> &nbsp;·&nbsp; <a href="#/rankings">Rank every country →</a></p>
  </div>`;
}
