// NationAtlas views — one renderer per route. Each returns HTML; main.js
// drops it into #view and marks the nav. All figures come from data.js.

import { ALL, BY_CODE, INDICATORS, REGIONS, medianOf, rankOf } from './data.js';
import { hbarChart, vbarChart, dotMap, groupBars, vsMedianBar, lineChart } from './charts.js';

export function fmt(v, ind) {
  const n = Number(v).toFixed(ind.decimals);
  const [a, b] = n.split('.');
  const grouped = a.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return b === undefined ? grouped : grouped + '.' + b;
}

function fmtVal(v, ind) {
  if (ind.unit === 'int$') return fmt(v, ind) + ' int$';
  return fmt(v, ind) + (ind.unit === 'million' ? ' m' : ' ' + ind.unit);
}

function topBy(key, n, dir = 'desc') {
  const ind = INDICATORS.find((i) => i.key === key);
  const s = [...ALL].sort((a, b) => (ind.higher === 'smaller' ? a[key] - b[key] : b[key] - a[key]));
  return s.slice(0, n);
}

function countryLink(c) {
  return `<a href="#/country/${c.code}">${c.name}</a>`;
}

function leaderCard(title, country, key, note) {
  const ind = INDICATORS.find((i) => i.key === key);
  return `<div class="stat-tile"><div class="lbl">${title}</div>`
    + `<div class="num" style="font-size:22px">${country.name}</div>`
    + `<div class="rank">${fmtVal(country[key], ind)} · ${ind.label.toLowerCase()} (${ind.year})</div>`
    + `<div class="muted">${note}</div></div>`;
}

// renderHome / renderCountry take the trends bundle ({ TRENDS, YEARS,
// pctChange }) as an argument: main.js loads trends.js lazily, only when a
// route that needs it is opened, so the first load stays lean.
export function renderHome({ TRENDS, pctChange }) {
  const gdpInd = INDICATORS.find((i) => i.key === 'gdp');
  const popInd = INDICATORS.find((i) => i.key === 'pop');
  const totalPop = ALL.reduce((s, c) => s + c.pop, 0);
  const totalGdp = ALL.reduce((s, c) => s + c.gdp, 0);
  // Share of world population (2023, ~8,090m) — the map caption's "about 86%".
  // NOTE: a module-level function named `share` exists below (country share
  // lines); this local const must stay, or ${share} in the caption below
  // stringifies that function into the page.
  const share = Math.round((totalPop / 8090) * 100);
  const topGdp = topBy('gdp', 5).map((c) => ({ label: c.name, value: c.gdp, color: REGIONS[c.region] }));
  const topPop = topBy('pop', 5).map((c) => ({ label: c.name, value: c.pop, color: REGIONS[c.region] }));
  const regions = Object.keys(REGIONS).map((r) => {
    const cs = ALL.filter((c) => c.region === r);
    return { region: r, n: cs.length, pop: cs.reduce((s, c) => s + c.pop, 0), gdp: cs.reduce((s, c) => s + c.gdp, 0) };
  });
  // Movers since 2019: the biggest five-year changes in the atlas, computed
  // from the trend series — fastest-growing economy and population, and the
  // largest life-expectancy gain.
  const byGrowth = (key) => [...ALL].sort((a, b) => pctChange(b.code, key) - pctChange(a.code, key))[0];
  const gdpMover = byGrowth('gdp');
  const popMover = byGrowth('pop');
  const lifeMover = [...ALL].sort((a, b) => (TRENDS[b.code].life[4] - TRENDS[b.code].life[0]) - (TRENDS[a.code].life[4] - TRENDS[a.code].life[0]))[0];
  // The two most populous countries, and the share of the atlas they hold
  // together — one computed fact that gives the whole atlas its scale.
  const top2pop = [...ALL].sort((a, b) => b.pop - a.pop).slice(0, 2);
  const top2share = (((top2pop[0].pop + top2pop[1].pop) / totalPop) * 100).toFixed(1);

  return `
  <div class="hero">
  <p class="eyebrow">${ALL.length} countries · ${INDICATORS.length} indicators · 2019–2024</p>
  <h1>The world, counted.</h1>
  <p class="lede">The numbers that describe a country — how many people live there,
  what it earns, how long they live, what it emits — in one place, every
  figure sourced and dated.</p>
  <div class="card search-card"><label for="home-q" class="pick">Find a country</label>
    <input type="search" id="home-q" placeholder="Search a country, then press Enter" aria-label="Find a country" autocomplete="off">
    <div id="home-suggest" class="suggest" role="listbox" aria-label="Matching countries"></div>
    <p class="small muted" style="margin:8px 0 0">Or browse the <a href="#/rankings">rankings</a>, the <a href="#/indicators">twelve indicators</a>, or <a href="#/compare">compare three countries</a>.</p>
  </div>
  </div>
  <div class="grid4">
    <div class="stat-tile"><div class="num">${ALL.length}</div><div class="lbl">countries covered</div></div>
    <div class="stat-tile"><div class="num">${totalPop.toLocaleString('en-US')}<small> m</small></div><div class="lbl">people in these countries</div></div>
    <div class="stat-tile"><div class="num">$${(totalGdp / 1000).toFixed(1)}<small> tn</small></div><div class="lbl">combined GDP, 2023</div></div>
    <div class="stat-tile"><div class="num">${INDICATORS.length}</div><div class="lbl">indicators per country</div></div>
  </div>
  <div class="card map-card">
    <h2>Where they are</h2>
    <p class="small muted" style="margin-top:0">Each dot is a country, sized by population. The ${ALL.length} countries hold about ${share}% of humanity.</p>
    ${dotMap(ALL, { dark: true })}
    <p class="legend">${Object.entries(REGIONS).map(([r, col]) => `<span><span class="dot" style="background:${col}"></span>${r}</span>`).join('')}</p>
  </div>
  <div class="grid2">
    <div class="card"><h2>Largest economies</h2>
      <p class="small muted" style="margin-top:0">GDP, US$ billion, 2023 — World Bank</p>
      ${vbarChart(topGdp, { fmt: (v) => '$' + v.toLocaleString('en-US') })}
    </div>
    <div class="card"><h2>Most people</h2>
      <p class="small muted" style="margin-top:0">Population, millions, 2023 — World Bank</p>
      ${hbarChart(topPop, { fmt: (v) => v.toLocaleString('en-US') + ' m' })}
    </div>
  </div>
  <div class="card"><h2>Movers since 2019</h2>
    <p class="small muted" style="margin-top:0">The biggest five-year changes in this atlas, 2019–2023 — World Bank.</p>
    <div class="grid3">
      <div class="stat-tile"><div class="lbl">Fastest-growing economy</div>
        <div class="num" style="font-size:22px">${gdpMover.name}</div>
        <div class="rank">GDP +${pctChange(gdpMover.code, 'gdp').toFixed(0)}% since 2019</div>
        <div class="muted">${fmtVal(gdpMover.gdp, gdpInd)} GDP, 2023</div></div>
      <div class="stat-tile"><div class="lbl">Fastest-growing population</div>
        <div class="num" style="font-size:22px">${popMover.name}</div>
        <div class="rank">Population +${pctChange(popMover.code, 'pop').toFixed(1)}% since 2019</div>
        <div class="muted">${fmtVal(popMover.pop, popInd)} people, 2023</div></div>
      <div class="stat-tile"><div class="lbl">Biggest life-expectancy gain</div>
        <div class="num" style="font-size:22px">${lifeMover.name}</div>
        <div class="rank">+${(TRENDS[lifeMover.code].life[4] - TRENDS[lifeMover.code].life[0]).toFixed(1)} years since 2019</div>
        <div class="muted">${fmtVal(lifeMover.life, INDICATORS.find((i) => i.key === 'life'))} in 2023</div></div>
    </div>
    <p class="small" style="margin:12px 0 0">${top2pop[0].name} and ${top2pop[1].name} together hold ${top2share}% of the people in this atlas.</p>
  </div>
  <div class="card"><h2>Leaders on the things that matter</h2>
    <div class="grid3">
      ${leaderCard('Longest lives', topBy('life', 1)[0], 'life', 'Life expectancy at birth, 2023.')}
      ${leaderCard('Richest per person', topBy('gdppp', 1)[0], 'gdppp', 'GDP per capita, PPP, 2023.')}
      ${leaderCard('Cleanest power', topBy('renew', 1)[0], 'renew', 'Renewable share of electricity, 2023.')}
      ${leaderCard('Lowest emissions', topBy('co2', 1)[0], 'co2', 'CO₂ per person, 2022 — small emitters lead here.')}
      ${leaderCard('Most connected', topBy('net', 1)[0], 'net', 'People using the internet, 2023.')}
      ${leaderCard('Highest development', topBy('hdi', 1)[0], 'hdi', 'Human Development Index, 2022.')}
    </div>
  </div>
  <div class="card"><h2>By region</h2>
    <div class="tablewrap"><table class="data">
      <thead><tr><th>Region</th><th>Countries</th><th>Population (m)</th><th>GDP (US$ bn)</th></tr></thead>
      <tbody>${regions.map((r) => `<tr><td class="name">${r.region}</td><td>${r.n}</td><td>${r.pop.toLocaleString('en-US')}</td><td>${r.gdp.toLocaleString('en-US')}</td></tr>`).join('')}</tbody>
    </table></div>
    <p class="small" style="margin:12px 0 0"><a href="#/rankings">See the full rankings →</a> &nbsp;·&nbsp; <a href="#/compare">Compare countries →</a> &nbsp;·&nbsp; <a href="#/indicators">Browse the twelve indicators →</a></p>
  </div>`;
}

// Home search: typing shows live suggestions (up to 6 matching countries,
// each a link to its page); pressing Enter jumps to the exact match, or the
// first name containing the text. The live list replaces the datalist, which
// behaves poorly on phones.
export function bindHome(root) {
  const q = root.querySelector('#home-q');
  if (!q) return;
  const box = root.querySelector('#home-suggest');
  const renderSuggest = () => {
    const text = q.value.trim().toLowerCase();
    if (!text || text.length < 2) { box.innerHTML = ''; return; }
    const hits = ALL.filter((c) => c.name.toLowerCase().includes(text)).slice(0, 6);
    box.innerHTML = hits.map((c) =>
      `<a href="#/country/${c.code}" role="option">${c.name} <span>${c.region} · ${c.pop.toLocaleString('en-US')} m people</span></a>`).join('')
      || '<span class="suggest-none">No country matches that name.</span>';
  };
  q.addEventListener('input', renderSuggest);
  q.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const text = q.value.trim().toLowerCase();
    if (!text) return;
    const exact = ALL.find((c) => c.name.toLowerCase() === text);
    const hit = exact || ALL.find((c) => c.name.toLowerCase().includes(text));
    if (hit) location.hash = '#/country/' + hit.code;
  });
}

// Rankings: the full 47-country table, sortable by any indicator, with a
// region filter and a name search. State lives in the module, not the URL.
let rankState = { key: 'gdp', region: 'All', q: '' };

export function renderRankings() {
  const ind = INDICATORS.find((i) => i.key === rankState.key);
  let rows = ALL.filter((c) => (rankState.region === 'All' || c.region === rankState.region)
    && (!rankState.q || c.name.toLowerCase().includes(rankState.q.toLowerCase())));
  rows = [...rows].sort((a, b) => (ind.higher === 'smaller' ? a[rankState.key] - b[rankState.key] : b[rankState.key] - a[rankState.key]));

  const chips = ['All', ...Object.keys(REGIONS)].map((r) =>
    `<button class="chip${rankState.region === r ? ' on' : ''}" data-region="${r}">${r}</button>`).join('');
  const opts = INDICATORS.map((i) =>
    `<option value="${i.key}"${i.key === rankState.key ? ' selected' : ''}>${i.label} (${i.year})</option>`).join('');

  return `
  <p class="eyebrow">Rankings</p>
  <h1>Rank every country</h1>
  <p class="lede">All ${ALL.length} countries, sorted by the indicator you choose. Click a
  column heading to sort by it; filter by region or search by name. Each
  indicator also has <a href="#/indicators">its own page</a> with the full ranking.</p>
  <div class="card">
    <div class="toolbar">
      <label>Rank by <select id="rank-by" aria-label="Indicator">${opts}</select></label>
      <input type="search" id="rank-q" placeholder="Search a country…" value="${rankState.q}" aria-label="Search countries">
    </div>
    <div class="toolbar">${chips}</div>
    <div class="tablewrap"><table class="data">
      <thead><tr>
        <th>#</th><th>Country</th><th>Region</th>
        ${INDICATORS.map((i) => `<th class="sortable" data-sort="${i.key}">${i.label}</th>`).join('')}
      </tr></thead>
      <tbody>${rows.map((c, i) => `<tr>
        <td>${i + 1}</td>
        <td class="name">${countryLink(c)}</td>
        <td>${c.region}</td>
        ${INDICATORS.map((x) => `<td${x.key === rankState.key ? ' style="font-weight:700"' : ''}>${fmtVal(c[x.key], x)}</td>`).join('')}
      </tr>`).join('') || '<tr><td colspan="15">No countries match that search.</td></tr>'}</tbody>
    </table></div>
    <p class="muted">Showing ${rows.length} of ${ALL.length} countries · ${ind.label}, ${ind.year}, ${ind.source}. ${ind.higher === 'smaller' ? 'Lower is better here.' : ind.higher === 'bigger' ? 'Higher is better here.' : ''}</p>
  </div>`;
}

export function bindRankings(root) {
  const sel = root.querySelector('#rank-by');
  if (sel) sel.addEventListener('change', () => { rankState.key = sel.value; refreshRankings(); });
  const q = root.querySelector('#rank-q');
  if (q) q.addEventListener('input', () => { rankState.q = q.value; refreshRankings(true); });
  root.querySelectorAll('[data-region]').forEach((b) =>
    b.addEventListener('click', () => { rankState.region = b.dataset.region; refreshRankings(); }));
  root.querySelectorAll('[data-sort]').forEach((th) =>
    th.addEventListener('click', () => { rankState.key = th.dataset.sort; refreshRankings(); }));
}

function refreshRankings(keepFocus = false) {
  const view = document.querySelector('#view');
  const q = keepFocus ? document.querySelector('#rank-q')?.value ?? '' : rankState.q;
  const pos = keepFocus ? document.querySelector('#rank-q')?.selectionStart ?? 0 : 0;
  view.innerHTML = renderRankings();
  bindRankings(view);
  if (keepFocus) {
    const input = document.querySelector('#rank-q');
    input.focus();
    input.setSelectionRange(pos, pos);
  }
}

// "In brief" — a two-sentence plain-language summary computed from the
// country's own figures: its two best ranks in the atlas, and the
// 'higher is better' indicator where it sits furthest from the world median
// (the most below it, or if none is below, the most above it). The contrast
// indicator is never one of the two best ranks, so the second sentence adds
// new information instead of repeating the first.
function briefFor(c) {
  const ranked = INDICATORS.map((ind) => ({ ind, rank: rankOf(c.code, ind.key) }))
    .sort((a, b) => a.rank - b.rank || INDICATORS.indexOf(a.ind) - INDICATORS.indexOf(b.ind));
  const [best, second] = ranked;
  const topKeys = new Set([best.ind.key, second.ind.key]);
  const contrast = INDICATORS
    .filter((ind) => ind.higher === 'bigger' && !topKeys.has(ind.key))
    .map((ind) => ({ ind, gap: (c[ind.key] - medianOf(ind.key)) / medianOf(ind.key) }))
    .sort((a, b) => (a.gap < 0 && b.gap < 0 ? a.gap - b.gap : a.gap < 0 ? -1 : b.gap < 0 ? 1 : b.gap - a.gap))[0];
  const first = `In brief — ${c.name} ranks #${best.rank} of ${ALL.length} for ${best.ind.label} and #${second.rank} for ${second.ind.label}.`;
  const dir = contrast.gap < 0 ? 'below' : 'above';
  const second2 = `Its ${contrast.ind.label} of ${fmtVal(c[contrast.ind.key], contrast.ind)} sits ${dir} the world median of ${fmtVal(medianOf(contrast.ind.key), contrast.ind)}.`;
  return first + ' ' + second2;
}

// Share of the atlas total for one indicator, in percent (one decimal).
function share(value, key) {
  const total = ALL.reduce((s, c) => s + c[key], 0);
  return ((value / total) * 100).toFixed(1);
}

// Country page: profile tiles, all 12 indicators against the world median,
// and the country's regional peers by GDP per capita.
export function renderCountry(code, { TRENDS, YEARS, pctChange }) {
  const c = BY_CODE[code];
  if (!c) return `<h1>Country not found</h1><p><a href="#/rankings">Back to the rankings →</a></p>`;
  const peers = ALL.filter((x) => x.region === c.region && x.code !== c.code)
    .sort((a, b) => b.gdppp - a.gdppp).slice(0, 5);
  // Alphabetical neighbours, so a reader can walk through the atlas one
  // country at a time without going back to the rankings.
  const byName = [...ALL].sort((a, b) => a.name.localeCompare(b.name));
  const at = byName.findIndex((x) => x.code === c.code);
  const prevC = byName[(at - 1 + byName.length) % byName.length];
  const nextC = byName[(at + 1) % byName.length];
  const maxOf = (key) => Math.max(...ALL.map((x) => x[key]));

  const tiles = ['pop', 'gdp', 'gdppp', 'life'].map((key) => {
    const ind = INDICATORS.find((i) => i.key === key);
    return `<div class="stat-tile"><div class="num">${fmtVal(c[key], ind)}</div>
      <div class="lbl">${ind.label} (${ind.year})</div>
      <div class="rank">Rank #${rankOf(c.code, key)} of ${ALL.length}</div></div>`;
  }).join('');

  const rows = INDICATORS.map((ind) => {
    const med = medianOf(ind.key);
    return `<div class="ind-row">
      <div><div class="ind-name"><a href="#/indicator/${ind.key}">${ind.label}</a></div><div class="ind-meta">${ind.source}, ${ind.year}</div></div>
      <div>${vsMedianBar(c[ind.key], med, maxOf(ind.key), REGIONS[c.region])}
        <div class="muted">World median ${fmtVal(med, ind)} · the dark line marks the median</div></div>
      <div class="ind-val">${fmtVal(c[ind.key], ind)}<small>rank #${rankOf(c.code, ind.key)} of ${ALL.length}</small></div>
    </div>`;
  }).join('');

  // Five-year trends, 2019-2023 (World Bank): GDP, population and life
  // expectancy line charts, with the change since 2019 called out.
  const t = TRENDS[c.code];
  const gdpChg = pctChange(c.code, 'gdp');
  const popChg = pctChange(c.code, 'pop');
  const lifeChg = t.life[4] - t.life[0];
  const trends = `
  <div class="card"><h2>The last five years</h2>
    <p class="small muted" style="margin-top:0">GDP, population and life expectancy, 2019–2023 — World Bank. The pandemic dip of 2020 shows in most economies, and in life expectancy too.</p>
    <div class="trend-grid">
      <div><h3>GDP (US$ bn)</h3>${lineChart(t.gdp, YEARS, { fmt: (v) => '$' + v.toLocaleString('en-US') })}</div>
      <div><h3>Population (millions)</h3>${lineChart(t.pop, YEARS, { fmt: (v) => v.toLocaleString('en-US'), color: '#2f5d8a' })}</div>
      <div><h3>Life expectancy (years)</h3>${lineChart(t.life, YEARS, { fmt: (v) => v.toFixed(1), color: '#c07a1a' })}</div>
    </div>
    <p class="change-line">
      <span class="change-chip">GDP ${gdpChg >= 0 ? '+' : ''}${gdpChg.toFixed(0)}% since 2019</span>
      <span class="change-chip">Population ${popChg >= 0 ? '+' : ''}${popChg.toFixed(1)}% since 2019</span>
      <span class="change-chip">Life expectancy ${lifeChg >= 0 ? '+' : ''}${lifeChg.toFixed(1)} years since 2019</span>
    </p>
  </div>`;

  return `
  <p class="eyebrow">${c.region} · ${c.code}</p>
  <h1>${c.name}<span class="region-tag" style="background:${REGIONS[c.region]}">${c.region}</span></h1>
  <p class="lede">A profile of ${c.name} across all 12 indicators, each shown against the
  median of the ${ALL.length} countries in this atlas.</p>
  <p class="brief">${briefFor(c)}</p>
  <p class="small">Share of the atlas: ${c.name} holds ${share(c.pop, 'pop')}% of the people and ${share(c.gdp, 'gdp')}% of the GDP of the ${ALL.length} countries here.</p>
  <div class="grid4">${tiles}</div>
  ${trends}
  <div class="card"><h2>All indicators</h2>${rows}</div>
  <div class="card"><h2>Regional peers — richest per person</h2>
    <p class="small muted" style="margin-top:0">Other ${c.region} countries, by GDP per capita (PPP), 2023.</p>
    <div class="tablewrap"><table class="data">
      <thead><tr><th>Country</th><th>GDP per capita (PPP)</th><th>Life expectancy</th><th>HDI</th></tr></thead>
      <tbody>${peers.map((p) => `<tr><td class="name">${countryLink(p)}</td><td>${fmtVal(p.gdppp, INDICATORS[2])}</td><td>${fmtVal(p.life, INDICATORS[3])}</td><td>${fmtVal(p.hdi, INDICATORS[11])}</td></tr>`).join('')}</tbody>
    </table></div>
    <p class="small" style="margin:12px 0 0"><a href="#/compare?c=${c.code}">Compare ${c.name} with others →</a></p>
  </div>
  <div class="card countrynav">
    <a href="#/country/${prevC.code}">← ${prevC.name}</a>
    <a href="#/rankings">All ${ALL.length} countries</a>
    <a href="#/country/${nextC.code}">${nextC.name} →</a>
  </div>`;
}

// Compare: pick up to 3 countries, see every indicator side by side.
export function renderCompare(selected) {
  const codes = selected.filter((c) => BY_CODE[c]).slice(0, 3);
  const chosen = codes.map((c) => BY_CODE[c]);
  const pickers = [0, 1, 2].map((i) => {
    const slotOpts = ALL.map((c) =>
      `<option value="${c.code}"${codes[i] === c.code ? ' selected' : ''}>${c.name}</option>`).join('');
    return `<div><label class="pick" for="cmp-${i}">Country ${i + 1}</label>
    <select id="cmp-${i}" data-slot="${i}"><option value="">— choose —</option>${slotOpts}</select></div>`;
  }).join('');

  let body = '';
  if (chosen.length < 2) {
    body = `<div class="card"><p>Pick at least two countries above to compare them across all 12 indicators.</p></div>`;
  } else {
    body = INDICATORS.map((ind) => {
      // The leader among the chosen countries, by the indicator's direction.
      const leader = ind.higher === 'smaller'
        ? chosen.reduce((a, b) => (a[ind.key] < b[ind.key] ? a : b))
        : chosen.reduce((a, b) => (a[ind.key] > b[ind.key] ? a : b));
      const word = ind.higher === 'smaller' ? 'Lowest' : ind.higher === 'bigger' ? 'Highest' : 'Largest';
      return `<div class="card"><h2>${ind.label} <span class="muted">· ${ind.source}, ${ind.year}</span></h2>
      ${groupBars(chosen, ind, { fmt: (v) => fmtVal(v, ind) })}
      <p class="small" style="margin:8px 0 0">${word} among these: <strong>${leader.name}</strong> — ${fmtVal(leader[ind.key], ind)}.</p>
      <p class="muted" style="margin:8px 0 0">${ind.higher === 'smaller' ? 'Lower is better.' : ind.higher === 'bigger' ? 'Higher is better.' : 'No better or worse — it just describes the population.'}</p>
    </div>`;
    }).join('');
    body += `<div class="card"><h2>Head to head</h2><div class="tablewrap"><table class="data">
      <thead><tr><th>Indicator</th>${chosen.map((c) => `<th>${c.name}</th>`).join('')}</tr></thead>
      <tbody>${INDICATORS.map((ind) => `<tr><td class="name">${ind.label}</td>${chosen.map((c) => `<td>${fmtVal(c[ind.key], ind)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div></div>`;
  }

  return `
  <p class="eyebrow">Compare</p>
  <h1>Put countries side by side</h1>
  <p class="lede">Choose up to three countries and see every indicator next to each other —
  the bars are scaled within each indicator, so different units never mix.</p>
  <div class="card"><div class="grid3">${pickers}</div></div>
  ${body}`;
}

export function bindCompare(root) {
  root.querySelectorAll('select[data-slot]').forEach((sel) =>
    sel.addEventListener('change', () => {
      const picks = [0, 1, 2].map((i) => root.querySelector(`#cmp-${i}`).value).filter(Boolean);
      const seen = new Set();
      const deduped = picks.filter((c) => (seen.has(c) ? false : (seen.add(c), true)));
      location.hash = '#/compare' + (deduped.length ? '?c=' + deduped.join(',') : '');
    }));
}

export function renderAbout() {
  return `
  <p class="eyebrow">Sources &amp; method</p>
  <h1>Where the numbers come from</h1>
  <p class="lede">Every figure in NationAtlas is a public statistic, rounded for reading.
  Nothing is estimated by us and nothing is fetched at run time — the data
  ships inside the site's own files.</p>
  <div class="card"><h2>Sources by indicator</h2>
    <div class="tablewrap"><table class="data">
      <thead><tr><th>Indicator</th><th>Year</th><th>Source</th></tr></thead>
      <tbody>${INDICATORS.map((i) => `<tr><td class="name">${i.label}</td><td>${i.year}</td><td>${i.source}</td></tr>`).join('')}</tbody>
    </table></div>
  </div>
  <div class="card"><h2>How to read it</h2>
    <p><strong>Ranks</strong> are out of the ${ALL.length} countries in this atlas, not the
    world — a rank of #1 means first among these 87. <strong>“Higher is better”</strong>
    applies where it makes sense (life expectancy, income, literacy); for CO₂
    and unemployment, lower is better; for median age and urban share there is
    no better or worse.</p>
    <p><strong>GDP per capita (PPP)</strong> adjusts incomes for what money buys locally,
    so it compares living standards better than nominal GDP per person.
    <strong>HDI</strong> (UNDP, 0–1) blends health, schooling and income into one index.</p>
    <p><strong>Renewable electricity</strong> is the share of a country's electricity
    generated from renewables (Ember, 2023). Ukraine's figure is Ember's latest
    available (2022), as Ember has no 2023 data for Ukraine. <strong>Adult literacy</strong> uses each
    country's latest UNESCO figure, 2018–2023.</p>
    <p><strong>Five-year trends</strong> on each country page are population, GDP
    and life expectancy, 2019–2023, from the World Bank — the same series behind the “Movers since
    2019” on the home page. The 2020 dip in most economies is the pandemic,
    and it shows in life expectancy too.
    <strong>CO₂ per capita</strong> is the World Bank's published 2022 series: the Bank
    has since archived that indicator, so 2022 is the latest vintage.</p>
  </div>
  <div class="card"><h2>Coverage</h2>
    <p>${ALL.length} countries across 5 regions — the world's largest economies and most
    populous nations, plus a spread of smaller ones so every region is
    represented. Together they hold about 7.0 billion people — about 86% of
    humanity — and about 98% of world GDP. Figures are rounded; for exact values consult the source
    publications listed above.</p>
    <p class="muted">NationAtlas is an original atlas. It is not affiliated with the World Bank,
    the United Nations, UNDP, ILO, Ember or UNESCO, and it copies no other
    statistics site's design or text.</p>
  </div>`;
}
