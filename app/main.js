// NationAtlas entry point: hash routing, shared page state, and control wiring.
// Routes: #/ (overview), #/country/CHN, #/compare, #/indicator/gdp,
// #/method. Everything renders from data.js through views.js; the page never
// fetches anything, so it works offline from its own files.

import { COUNTRIES } from './data.js';
import { overviewView, countryView, compareView, indicatorView, methodView } from './views.js';

const view = document.getElementById('view');

// Shared, in-memory page state (no cookies, nothing stored).
const state = {
  region: 'All regions',
  query: '',
  sortKey: 'population',
  sortDir: 'desc',
  compareCodes: ['USA', 'CHN', 'IND'],
  compareIndicator: 'gdp',
};

function parseRoute() {
  const hash = location.hash.replace(/^#\/?/, '');
  const parts = hash.split('/').filter(Boolean);
  if (parts.length === 0) return { page: 'overview' };
  if (parts[0] === 'country' && parts[1]) return { page: 'country', code: parts[1].toUpperCase() };
  if (parts[0] === 'compare') return { page: 'compare' };
  if (parts[0] === 'indicator' && parts[1]) return { page: 'indicator', key: parts[1] };
  if (parts[0] === 'method') return { page: 'method' };
  return { page: 'overview' };
}

function render() {
  const route = parseRoute();
  // Remember whether the search box had focus, so typing keeps it after the
  // table re-renders — but never grab focus on a fresh page load.
  const searchHadFocus = document.activeElement && document.activeElement.id === 'search';
  document.querySelectorAll('.nav-link').forEach((a) => {
    const on = (route.page === 'overview' && a.dataset.page === 'overview')
      || (route.page === 'compare' && a.dataset.page === 'compare')
      || (route.page === 'method' && a.dataset.page === 'method');
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  if (route.page === 'country') view.innerHTML = countryView(route.code);
  else if (route.page === 'compare') view.innerHTML = compareView(state);
  else if (route.page === 'indicator') view.innerHTML = indicatorView(route.key, state);
  else if (route.page === 'method') view.innerHTML = methodView();
  else view.innerHTML = overviewView(state);
  wire(route, searchHadFocus);
  window.scrollTo(0, 0);
}

function wire(route, searchHadFocus) {
  // Overview controls: search, region chips, sortable columns.
  const search = document.getElementById('search');
  if (search) {
    search.addEventListener('input', () => { state.query = search.value; render(); });
    // Keep focus in the box while typing re-renders the table.
    if (searchHadFocus) {
      const pos = search.value.length;
      search.focus();
      search.setSelectionRange(pos, pos);
    }
  }
  view.querySelectorAll('[data-region]').forEach((b) =>
    b.addEventListener('click', () => { state.region = b.dataset.region; render(); }));
  view.querySelectorAll('[data-sort]').forEach((b) =>
    b.addEventListener('click', () => {
      const key = b.dataset.sort;
      if (state.sortKey === key) state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
      else { state.sortKey = key; state.sortDir = key === 'name' ? 'asc' : 'desc'; }
      render();
    }));

  // Compare controls: indicator menu and country checkboxes (max 4).
  const ind = document.getElementById('compare-indicator');
  if (ind) ind.addEventListener('change', () => { state.compareIndicator = ind.value; render(); });
  view.querySelectorAll('input[data-code]').forEach((box) =>
    box.addEventListener('change', () => {
      const code = box.dataset.code;
      if (box.checked) {
        if (state.compareCodes.length >= 4) { box.checked = false; return; }
        state.compareCodes.push(code);
      } else {
        state.compareCodes = state.compareCodes.filter((c) => c !== code);
      }
      render();
    }));

  // A compare link can pre-add a country: #/compare?add=CHN
  if (route.page === 'compare') {
    const add = new URLSearchParams(location.hash.split('?')[1] || '').get('add');
    if (add && COUNTRIES.some((c) => c.code === add) && !state.compareCodes.includes(add)) {
      if (state.compareCodes.length < 4) state.compareCodes.push(add);
      history.replaceState(null, '', '#/compare');
      render();
    }
  }
}

window.addEventListener('hashchange', render);
render();
