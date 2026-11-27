// NationAtlas boot — hash router, no framework, no network.
// Routes: #/ (atlas home) · #/rankings · #/country/CODE · #/compare?c=A,B,C
// · #/indicators · #/indicator/KEY · #/about. Unknown routes fall back to home.

import { renderHome, bindHome, renderRankings, bindRankings, renderCountry, renderCompare, bindCompare, renderAbout } from './views.js';
import { renderIndicators, renderIndicator } from './indicators.js';

const view = document.querySelector('#view');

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

function route() {
  const { parts, params } = parseHash();
  const [page, arg] = parts;
  window.scrollTo(0, 0);
  if (page === 'rankings') {
    view.innerHTML = renderRankings();
    bindRankings(view);
    setActiveNav('rankings');
  } else if (page === 'indicators') {
    view.innerHTML = renderIndicators();
    setActiveNav('indicators');
  } else if (page === 'indicator' && arg) {
    view.innerHTML = renderIndicator(arg.toLowerCase());
    setActiveNav('indicators');
  } else if (page === 'country' && arg) {
    view.innerHTML = renderCountry(arg.toUpperCase());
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
    view.innerHTML = renderHome();
    bindHome(view);
    setActiveNav('home');
  }
  document.title = 'NationAtlas — World Statistics Atlas';
}

window.addEventListener('hashchange', route);
route();
