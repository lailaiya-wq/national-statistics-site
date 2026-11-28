// NationAtlas boot — hash router, no framework, no network.
// Routes: #/ (atlas home) · #/rankings · #/country/CODE · #/compare?c=A,B,C
// · #/indicators · #/indicator/KEY · #/about. Unknown routes fall back to home.
// The first load is only what the landing route needs: trends.js (the
// five-year series behind the home movers and the country charts) and
// indicators.js (the indicator pages) load on demand with a literal
// import(), so the dossier lists them under "Loaded later by import()"
// instead of in the first load.

import { renderHome, bindHome, renderRankings, bindRankings, renderCountry, renderCompare, bindCompare, renderAbout } from './views.js';

const view = document.querySelector('#view');

// Cached lazy loads: each module is fetched once, however often the routes
// that need it are opened.
let trendsPromise = null;
function loadTrends() { return trendsPromise ??= import('./trends.js'); }
let indicatorsPromise = null;
function loadIndicators() { return indicatorsPromise ??= import('./indicators.js'); }

function setActiveNav(name) {
  document.querySelectorAll('.mainnav a').forEach((a) =>
    a.classList.toggle('active', a.dataset.nav === name));
}

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, query] = raw.split('?');
  const parts = path.split('/').filter(Boolean);
  return { parts, params: new URLSearchParams(query || '') };
}

async function route() {
  const { parts, params } = parseHash();
  const [page, arg] = parts;
  window.scrollTo(0, 0);
  if (page === 'rankings') {
    view.innerHTML = renderRankings();
    bindRankings(view);
    setActiveNav('rankings');
  } else if (page === 'indicators') {
    const { renderIndicators } = await loadIndicators();
    view.innerHTML = renderIndicators();
    setActiveNav('indicators');
  } else if (page === 'indicator' && arg) {
    const { renderIndicator } = await loadIndicators();
    view.innerHTML = renderIndicator(arg.toLowerCase());
    setActiveNav('indicators');
  } else if (page === 'country' && arg) {
    view.innerHTML = renderCountry(arg.toUpperCase(), await loadTrends());
    setActiveNav('home');
  } else if (page === 'compare') {
    const picked = (params.get('c') || 'USA,CHN,DEU').split(',').filter(Boolean);
    view.innerHTML = renderCompare(picked);
    bindCompare(view);
    setActiveNav('compare');
  } else if (page === 'about') {
    view.innerHTML = renderAbout();
    setActiveNav('about');
  } else {
    view.innerHTML = renderHome(await loadTrends());
    bindHome(view);
    setActiveNav('home');
  }
  document.title = 'NationAtlas — World Statistics Atlas';
}

window.addEventListener('hashchange', route);
route();
