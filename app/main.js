// Nusantara in Numbers — routing, the year slider and the province picker.
// Hash routes: #/ (home), #/people, #/money, #/work, #/daily, #/provinces,
// #/sources. The year slider lives in the header and re-renders the current
// section; the province picker lives on the Provinces page.

import { FIRST_YEAR, LAST_YEAR } from './data.js';
import { viewHome, viewPeople, viewMoney, viewWork, viewDaily, viewProvinces, viewSources, provinceDetail } from './views.js';

const state = { year: LAST_YEAR, province: 'West Java' };
const app = document.getElementById('app');
const yearSlider = document.getElementById('year-slider');
const yearReadout = document.getElementById('year-readout');
const yearMinus = document.getElementById('year-minus');
const yearPlus = document.getElementById('year-plus');

const ROUTES = {
  '/': viewHome,
  '/people': viewPeople,
  '/money': viewMoney,
  '/work': viewWork,
  '/daily': viewDaily,
  '/provinces': viewProvinces,
  '/sources': viewSources,
};

const TITLES = {
  '/': 'Nusantara in Numbers — Indonesia\'s statistics, explored',
  '/people': 'People — Nusantara in Numbers',
  '/money': 'Money — Nusantara in Numbers',
  '/work': 'Work — Nusantara in Numbers',
  '/daily': 'Daily life — Nusantara in Numbers',
  '/provinces': 'Provinces — Nusantara in Numbers',
  '/sources': 'Sources — Nusantara in Numbers',
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] ? hash : '/';
}

function render() {
  const route = currentRoute();
  app.innerHTML = ROUTES[route](state);
  document.title = TITLES[route];
  document.querySelectorAll('.nav-link').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + route);
  });
  wireSection(route);
  window.scrollTo(0, 0);
}

function wireSection(route) {
  if (route === '/provinces') {
    const select = document.getElementById('province-select');
    if (select) {
      select.addEventListener('change', () => {
        state.province = select.value;
        render();
      });
    }
    document.querySelectorAll('[data-province]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.province = btn.getAttribute('data-province');
        render();
      });
    });
    document.querySelectorAll('.sort-btn').forEach((btn) => {
      btn.addEventListener('click', () => sortTable(btn.getAttribute('data-sort')));
    });
    document.querySelectorAll('#province-table tbody tr').forEach((tr) => {
      tr.addEventListener('click', () => {
        state.province = tr.getAttribute('data-province');
        render();
      });
    });
  }
}

function sortTable(key) {
  const tbody = document.querySelector('#province-table tbody');
  if (!tbody) return;
  const rows = Array.from(tbody.querySelectorAll('tr'));
  const getVal = (tr) => {
    const cells = tr.querySelectorAll('td');
    if (key === 'name') return cells[1].textContent.trim();
    if (key === 'density') return parseFloat(cells[6].textContent.replace(/,/g, ''));
    return parseFloat(cells[4].textContent.replace(/,/g, ''));
  };
  rows.sort((a, b) => {
    const va = getVal(a), vb = getVal(b);
    if (typeof va === 'string') return va.localeCompare(vb);
    return vb - va;
  });
  rows.forEach((tr, i) => {
    tr.querySelector('td').textContent = String(i + 1);
    tbody.appendChild(tr);
  });
}

function setYear(y) {
  state.year = Math.max(FIRST_YEAR, Math.min(LAST_YEAR, y));
  yearSlider.value = String(state.year);
  yearReadout.textContent = String(state.year);
  render();
}

yearSlider.addEventListener('input', () => setYear(parseInt(yearSlider.value, 10)));
yearMinus.addEventListener('click', () => setYear(state.year - 1));
yearPlus.addEventListener('click', () => setYear(state.year + 1));

window.addEventListener('hashchange', render);
render();
