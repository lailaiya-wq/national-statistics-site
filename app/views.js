// NationAtlas views: each view is a function returning an HTML string.
// main.js renders the string into #view and wires the controls afterwards.
// All numbers come from data.js; nothing here fetches anything.

import { COUNTRIES, INDICATORS, REGIONS, byCode, indicatorMeta, worldTotals } from './data.js';
import { barChart, rankedBars, groupedBars, slopeChart } from './charts.js';

export function fmtMillions(v) { return v >= 1000 ? (v / 1000).toFixed(2) + ' bn' : v.toLocaleString('en-US') + ' m'; }
export function fmtBillions(v) { return '$' + v.toLocaleString('en-US') + ' bn'; }
export function fmtDollars(v) { return '$' + v.toLocaleString('en-US'); }
export function fmtPercent(v) { return v.toFixed(1) + '%'; }
export function fmtYears(v) { return v.toFixed(1) + ' yrs'; }
export function fmtTonnes(v) { return v.toFixed(1) + ' t'; }

export function formatValue(key, v) {
  if (key === 'population') return fmtMillions(v);
  if (key === 'gdp') return fmtBillions(v);
  if (key === 'gdpPerCapita') return fmtDollars(v);
  if (key === 'inflation' || key === 'unemployment') return fmtPercent(v);
  if (key === 'lifeExpectancy') return fmtYears(v);
  if (key === 'co2PerCapita') return fmtTonnes(v);
  return String(v);
}

function shortValue(key, v) {
  if (key === 'population') return v >= 1000 ? (v / 1000).toFixed(2) + 'B' : v + 'M';
  if (key === 'gdp') return '$' + (v >= 1000 ? (v / 1000).toFixed(1) + 'T' : v + 'B');
  if (key === 'gdpPerCapita') return '$' + Math.round(v / 1000) + 'k';
  if (key === 'inflation' || key === 'unemployment') return v.toFixed(1) + '%';
  if (key === 'lifeExpectancy') return v.toFixed(1);
  if (key === 'co2PerCapita') return v.toFixed(1) + 't';
  return String(v);
}

function sourceLine(meta) {
  return `<p class="source-note">Source: ${meta.source}, ${meta.year}. ${meta.blurb}</p>`;
}

function statCard(meta, value) {
  return `<div class="stat-card"><div class="stat-label">${meta.label}</div>`
    + `<div class="stat-value">${formatValue(meta.key, value)}</div>`
    + `<div class="stat-meta">${meta.unit} · ${meta.year}</div></div>`;
}

// ---------------- Overview ----------------
export function overviewView(state) {
  const totals = worldTotals();
  let rows = COUNTRIES.slice();
  if (state.region !== 'All regions') rows = rows.filter((c) => c.region === state.region);
  if (state.query) {
    const q = state.query.toLowerCase();
    rows = rows.filter((c) => c.name.toLowerCase().includes(q));
  }
  const key = state.sortKey;
  const dir = state.sortDir === 'asc' ? 1 : -1;
  rows.sort((a, b) => (a[key] - b[key]) * dir);
  const arrow = (k) => (state.sortKey === k ? (state.sortDir === 'asc' ? ' ▲' : ' ▼') : '');
  const th = (k, label) => `<th><button class="sort-btn" data-sort="${k}">${label}${arrow(k)}</button></th>`;
  const chips = REGIONS.map((r) =>
    `<button class="chip${state.region === r ? ' active' : ''}" data-region="${r}">${r}</button>`).join('');
  const body = rows.map((c) => `<tr>
      <td><a href="#/country/${c.code}">${c.name}</a></td>
      <td>${c.region}</td>
      <td class="num">${fmtMillions(c.population)}</td>
      <td class="num">${fmtBillions(c.gdp)}</td>
      <td class="num">${fmtDollars(c.gdpPerCapita)}</td>
      <td class="num">${fmtPercent(c.inflation)}</td>
      <td class="num">${fmtPercent(c.unemployment)}</td>
      <td class="num">${fmtYears(c.lifeExpectancy)}</td>
    </tr>`).join('');
  return `<section class="hero">
      <p class="kicker">World statistics atlas · 24 countries · 7 indicators</p>
      <h1>How big is a country,<br>in numbers?</h1>
      <p class="lede">Population, output, prices, jobs, health and carbon — the headline
      figures for the world's largest countries, each with its source and year,
      ready to sort, search and compare.</p>
      <div class="kpis">
        <div class="kpi"><span class="kpi-num">${totals.countries}</span><span class="kpi-label">countries covered</span></div>
        <div class="kpi"><span class="kpi-num">${fmtMillions(totals.population)}</span><span class="kpi-label">people in these countries (2024)</span></div>
        <div class="kpi"><span class="kpi-num">$${(totals.gdp / 1000).toFixed(1)} trillion</span><span class="kpi-label">combined GDP (2024)</span></div>
      </div>
    </section>
    <section class="card">
      <div class="controls">
        <input id="search" type="search" placeholder="Search a country…" value="${state.query.replaceAll('"', '&quot;')}" aria-label="Search countries">
        <div class="chips">${chips}</div>
      </div>
      <p class="hint">${rows.length} of ${COUNTRIES.length} countries · click a column heading to sort · click a country for its full profile</p>
      <div class="table-wrap"><table>
        <thead><tr><th><button class="sort-btn" data-sort="name">Country${arrow('name')}</button></th><th>Region</th>
        ${th('population', 'Population')}${th('gdp', 'GDP')}${th('gdpPerCapita', 'GDP / person')}
        ${th('inflation', 'Inflation')}${th('unemployment', 'Unemployment')}${th('lifeExpectancy', 'Life expectancy')}</tr></thead>
        <tbody>${body || '<tr><td colspan="8">No country matches that search.</td></tr>'}</tbody>
      </table></div>
      <p class="source-note">Population and GDP: World Bank WDI 2024. Inflation: IMF WEO 2024.
      Unemployment: ILO modelled, World Bank 2024. Life expectancy: World Bank 2023.
      Figures are rounded; see <a href="#/method">Methodology</a>.</p>
    </section>
    <section class="card">
      <h2>Biggest economies, 2024</h2>
      ${rankedBars(COUNTRIES.slice().sort((a, b) => b.gdp - a.gdp).map((c) => ({ label: c.name, value: c.gdp })), { formatValue: (v) => '$' + v.toLocaleString('en-US') + ' bn', limit: 8 })}
      <p class="source-note">GDP at current prices, World Bank WDI 2024.</p>
      <p><a class="btn" href="#/compare">Compare countries →</a> <a class="btn ghost" href="#/indicator/gdpPerCapita">Rank by GDP per person →</a></p>
    </section>`;
}

// ---------------- Country detail ----------------
export function countryView(code) {
  const c = byCode(code);
  if (!c) return `<section class="card"><h1>Country not found</h1><p>No country with code ${code} is in this atlas.</p><p><a href="#/">← Back to all countries</a></p></section>`;
  const popChange = (((c.population - c.pop2015) / c.pop2015) * 100).toFixed(1);
  const gdpChange = (((c.gdp - c.gdp2015) / c.gdp2015) * 100).toFixed(1);
  const cards = INDICATORS.slice(0, 6).map((m) => statCard(m, c[m.key])).join('');
  return `<section class="card">
      <p><a href="#/">← All countries</a> · <a href="#/compare?add=${c.code}">Compare ${c.name} →</a></p>
      <h1>${c.name}</h1>
      <p class="lede">${c.region} · ${fmtMillions(c.population)} people · $${(c.gdp / 1000).toFixed(2)} trillion GDP (2024)</p>
      <div class="stat-grid">${cards}</div>
      <p class="source-note">Sources: World Bank WDI (population, GDP, GDP per capita 2024; life expectancy 2023),
      IMF WEO (inflation 2024), ILO modelled via World Bank (unemployment 2024). Rounded approximations.</p>
    </section>
    <section class="card">
      <h2>GDP, 2015 – 2024</h2>
      ${barChart([
        { label: '2015', value: c.gdp2015 },
        { label: '2020', value: c.gdp2020 },
        { label: '2024', value: c.gdp },
      ], { formatValue: (v) => '$' + v.toLocaleString('en-US'), highlightLast: true })}
      <p class="source-note">GDP in US$ billion at current prices, World Bank WDI. ${c.name}'s economy
      ${Number(gdpChange) >= 0 ? 'grew' : 'shrank'} ${Math.abs(Number(gdpChange)).toFixed(0)}% between 2015 and 2024 in dollar terms.</p>
    </section>
    <section class="card">
      <h2>Population, 2015 → 2024</h2>
      ${slopeChart({ label: '2015', value: c.pop2015 }, { label: '2024', value: c.population }, { formatValue: (v) => fmtMillions(v) })}
      <p class="source-note">Mid-year population, World Bank WDI. ${popChange >= 0 ? '+' : ''}${popChange}% over nine years.</p>
    </section>
    <section class="card">
      <h2>Carbon per person</h2>
      <p class="big-number">${c.co2PerCapita.toFixed(1)} tonnes <span>of CO₂ per person per year (2023)</span></p>
      <p>For scale, the world average is about 4.7 tonnes. Source: Global Carbon Budget 2023.</p>
      <p><a class="btn" href="#/indicator/co2PerCapita">See the full ranking →</a></p>
    </section>`;
}

// ---------------- Compare ----------------
export function compareView(state) {
  const selected = state.compareCodes.map(byCode).filter(Boolean);
  const meta = indicatorMeta(state.compareIndicator);
  const options = COUNTRIES.map((c) =>
    `<label class="pick"><input type="checkbox" data-code="${c.code}"${selected.some((s) => s.code === c.code) ? ' checked' : ''}> ${c.name}</label>`).join('');
  const indOptions = INDICATORS.map((m) =>
    `<option value="${m.key}"${m.key === state.compareIndicator ? ' selected' : ''}>${m.label} (${m.year})</option>`).join('');
  let chart = '<p class="hint">Pick two to four countries to draw the comparison.</p>';
  let table = '';
  if (selected.length >= 2) {
    const groups = [{ label: meta.label, values: selected.map((c) => c[meta.key]) }];
    chart = groupedBars(groups, selected.map((c) => c.name), { formatValue: (v) => shortValue(meta.key, v) });
    table = `<div class="table-wrap"><table><thead><tr><th>Country</th>${INDICATORS.map((m) => `<th>${m.label}</th>`).join('')}</tr></thead><tbody>`
      + selected.map((c) => `<tr><td><a href="#/country/${c.code}">${c.name}</a></td>`
        + INDICATORS.map((m) => `<td class="num">${formatValue(m.key, c[m.key])}</td>`).join('') + '</tr>').join('')
      + '</tbody></table></div>';
  } else if (selected.length === 1) {
    chart = `<p class="hint">${selected[0].name} is selected — add at least one more country to compare.</p>`;
  }
  return `<section class="card">
      <h1>Compare countries</h1>
      <p class="lede">Pick up to four countries and one indicator. The chart and table update as you choose.</p>
      <label class="field-label" for="compare-indicator">Indicator</label>
      <select id="compare-indicator">${indOptions}</select>
      ${sourceLine(meta)}
      <div class="pick-grid">${options}</div>
      <p class="hint">${selected.length} selected (max 4)</p>
      ${chart}
      ${table}
    </section>`;
}

// ---------------- Indicator ranking ----------------
export function indicatorView(key, state) {
  const meta = indicatorMeta(key) || INDICATORS[0];
  const rows = COUNTRIES.slice().sort((a, b) => b[meta.key] - a[meta.key]);
  const tabs = INDICATORS.map((m) =>
    `<a class="chip${m.key === meta.key ? ' active' : ''}" href="#/indicator/${m.key}">${m.label}</a>`).join('');
  const body = rows.map((c, i) => `<tr><td>${i + 1}</td><td><a href="#/country/${c.code}">${c.name}</a></td>
      <td>${c.region}</td><td class="num">${formatValue(meta.key, c[meta.key])}</td></tr>`).join('');
  return `<section class="card">
      <h1>${meta.label} — ranked</h1>
      <p class="lede">${meta.blurb}</p>
      <div class="chips">${tabs}</div>
      ${rankedBars(rows.map((c) => ({ label: c.name, value: c[meta.key] })), { formatValue: (v) => shortValue(meta.key, v), limit: 12 })}
      ${sourceLine(meta)}
    </section>
    <section class="card">
      <h2>Full ranking — ${meta.label} (${meta.year})</h2>
      <div class="table-wrap"><table><thead><tr><th>#</th><th>Country</th><th>Region</th><th>${meta.label} (${meta.unit})</th></tr></thead>
      <tbody>${body}</tbody></table></div>
      ${sourceLine(meta)}
    </section>`;
}

// ---------------- Methodology ----------------
export function methodView() {
  return `<section class="card">
      <h1>Methodology &amp; sources</h1>
      <p class="lede">NationAtlas is an independent atlas of headline national statistics.
      It is not affiliated with the World Bank, the IMF or the United Nations.</p>
      <h2>Where the numbers come from</h2>
      <ul class="src-list">
        <li><strong>Population, GDP, GDP per capita</strong> — World Bank, World Development Indicators, 2024 (GDP series 2015, 2020, 2024).</li>
        <li><strong>Inflation</strong> — IMF World Economic Outlook, consumer prices, annual average, 2024.</li>
        <li><strong>Unemployment</strong> — ILO modelled estimates via World Bank WDI, 2024.</li>
        <li><strong>Life expectancy at birth</strong> — World Bank WDI, 2023.</li>
        <li><strong>CO₂ per person</strong> — Global Carbon Budget, fossil emissions, 2023.</li>
      </ul>
      <h2>How to read them</h2>
      <ul class="src-list">
        <li>Figures are rounded approximations, shown to keep the atlas readable. They are not a substitute for the source databases.</li>
        <li>GDP is at current market prices in US dollars; converting at market exchange rates makes fast-growing economies look jumpier than they are — see the 2015–2024 charts for the trend.</li>
        <li>Unemployment follows the ILO definition: without work, available for work, and seeking work. Definitions differ between national statistical offices.</li>
        <li>Coverage is the 24 largest countries by population, not the whole world.</li>
      </ul>
      <h2>About this site</h2>
      <p>NationAtlas is a single-page site that runs entirely from its own files — no network
      requests, no tracking, no cookies. It works offline in a desktop or phone browser.
      Charts are drawn as inline SVG by the site's own code. Built for make.fun's
      national statistics site bounty, November 2026.</p>
      <p><a class="btn" href="#/">Browse the atlas →</a></p>
    </section>`;
}
