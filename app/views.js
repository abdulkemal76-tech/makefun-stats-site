// Views for Nusantara in Numbers — one function per section.
// Each view reads the current year (and the chosen province, where it
// matters) and returns HTML. Charts are drawn by charts.js from data.js.

import { NATIONAL, YEARS, AGE_BANDS_2025, SECTORS_2025, PROVINCES, ISLANDS, PRICES_2025, FACTS, SOURCES, PROVINCE_TOTAL_POP, PROVINCE_MEDIAN_POP, gdpPerCapita, fmtInt, fmtMillions, fmtRp, fmtPct, seriesOf, valueAt } from './data.js';
import { lineChart, barChart, hbarChart, ageStructureChart, compareBar } from './charts.js';

function statCard(label, value, sub) {
  return `<div class="stat"><div class="stat-label">${label}</div><div class="stat-value">${value}</div><div class="stat-sub">${sub}</div></div>`;
}

function sectionHead(kicker, title, intro) {
  return `<p class="kicker">${kicker}</p><h1>${title}</h1><p class="lede">${intro}</p>`;
}

function sourceLine(text) {
  return `<p class="source">Source: ${text}</p>`;
}

function missingNote(what, years) {
  return `<p class="note">No figure for ${what} before ${years} in the series used here — the chart starts when the series starts.</p>`;
}

function yearNote(year) {
  return `<p class="year-note">Showing <strong>${year}</strong>. Move the year slider at the top of the page to see another year.</p>`;
}

// ---------- Home ----------

export function viewHome(state) {
  const y = state.year;
  const row = NATIONAL[y];
  const perCap = gdpPerCapita(y);
  const java = ISLANDS[0];
  return `
  ${sectionHead('Indonesia, in numbers', 'How many people live in Indonesia?', 'One country, 17,024 named islands, 38 provinces — and every figure below comes from a published source. Pick a year, pick a question, and the numbers answer.')}
  <div class="hero">
    <div class="hero-number">${fmtMillions(row.pop)}</div>
    <div class="hero-caption">people lived in Indonesia in ${y} — the world&rsquo;s fourth most populous country. In 2025 the official projection is 284.44 million.</div>
    <p class="hero-fine">BPS-Statistics Indonesia, mid-year projection${y === 2020 ? ' (2020 is the census count)' : ''}. The 2015 figure is 255.18 million, so the country added about 29 million people in a decade.</p>
  </div>
  ${yearNote(y)}
  <div class="stat-grid">
    ${statCard('Economy (GDP)', 'Rp ' + fmtInt(row.gdpNom) + ' trillion', 'Nominal GDP, ' + y + ' — Rp ' + perCap.toFixed(1) + ' million per person')}
    ${statCard('Economy grew', fmtPct(row.growth, 2), 'Real GDP growth, ' + y + (y === 2020 ? ' — the pandemic year' : ''))}
    ${statCard('Prices rose', fmtPct(row.infl, 2), 'Inflation, December year-on-year, ' + y)}
    ${statCard('Unemployed', fmtPct(row.unemp, 2), 'Open unemployment rate, August ' + y)}
    ${row.lifeExp ? statCard('Life expectancy', row.lifeExp.toFixed(2) + ' years', 'At birth, ' + y) : statCard('Life expectancy', '74.47 years', 'At birth, 2025 — the latest published figure')}
    ${row.poverty !== null ? statCard('Living in poverty', fmtPct(row.poverty, 2), 'Below the national poverty line, March ' + y + ' — ' + (y === 2025 ? '23.85 million people' : '')) : statCard('Living in poverty', '8.47%', 'Below the national poverty line, March 2025 — 23.85 million people')}
  </div>
  <h2>Ask the numbers a question</h2>
  <div class="question-grid">
    <a class="question" href="#/people"><strong>Who lives here?</strong><span>Population by province, age and island — and where the people are.</span></a>
    <a class="question" href="#/money"><strong>How rich is the country?</strong><span>GDP, growth, inflation and what a rupiah buys.</span></a>
    <a class="question" href="#/work"><strong>Who works, and at what?</strong><span>Jobs, unemployment, the informal sector and pay.</span></a>
    <a class="question" href="#/daily"><strong>What does daily life cost?</strong><span>Rice, fuel and electricity — plus schooling and health.</span></a>
    <a class="question" href="#/provinces"><strong>Where exactly?</strong><span>Pick any of the 38 provinces and see its numbers.</span></a>
    <a class="question" href="#/sources"><strong>Where do the figures come from?</strong><span>Every number, with its source and year.</span></a>
  </div>
  <h2>Where the people are</h2>
  <p>Java holds more than half the country on less than a tenth of its land. The bars below are each island group's share of the 2025 population.</p>
  ${hbarChart(ISLANDS.map((i) => ({ label: i.name, value: i.share })), { format: (v) => v.toFixed(1) + '%', title: 'Share of population by island group, 2025' })}
  ${sourceLine('BPS-Statistics Indonesia, provincial figures grouped by geographical unit, mid-2025.')}
  <p class="note">A note on two measures: BPS's mid-year projection for 2025 is 284.44 million; the United Nations' estimate for the same year is 285.72 million. They differ because one is a national projection and the other a UN estimate — this site uses the BPS figure everywhere.</p>`;
}

// ---------- People ----------

export function viewPeople(state) {
  const y = state.year;
  const row = NATIONAL[y];
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  return `
  ${sectionHead('People', 'Who lives in Indonesia?', 'From 255 million people in 2015 to 284 million in 2025 — a young country, still growing, and more than half of it on one island.')}
  ${yearNote(y)}
  <div class="stat-grid">
    ${statCard('Population in ' + y, fmtMillions(row.pop), y === 2020 ? '2020 census count' : 'BPS mid-year projection')}
    ${statCard('Median age', FACTS.medianAge2025 + ' years', 'Half the country is younger than this, 2025')}
    ${statCard('Children (0–14)', '24.2%', 'About 69 million children, 2025')}
    ${statCard('Working age (15–64)', '68.3%', 'About 194 million people, 2025')}
    ${statCard('Living in towns and cities', fmtPct(FACTS.urbanShare2025, 1), 'Urban share, 2025, United Nations')}
    ${statCard('On Java', fmtPct(FACTS.javaShare2025, 2), 'Share of all Indonesians, SUPAS 2025')}
  </div>
  <h2>Population, 2015–2025</h2>
  ${lineChart(seriesOf('pop'), { format: (v) => v.toFixed(0) + 'm', highlightYear: y, title: 'Population of Indonesia, 2015 to 2025, millions' })}
  ${sourceLine('BPS-Statistics Indonesia, mid-year projections; 2020 is the census count. The 2016 and 2017 points are interpolated between the 2015 and 2018 BPS points.')}
  <h2>The ten biggest provinces</h2>
  <p>West Java alone has more people than most countries in Europe. These are mid-2025 figures, in thousands of people.</p>
  ${hbarChart(top10.map((p) => ({ label: p.name, value: p.pop })), { format: (v) => fmtInt(v), title: 'Ten largest provinces by population, mid-2025' })}
  ${sourceLine('BPS-Statistics Indonesia provincial figures, mid-2025. See the Provinces page for all 38.')}
  <h2>How old is the country?</h2>
  <p>Indonesia is still young: a quarter of the population is under 15, and the largest single generation is Gen Z — 24.93% of everyone, according to the 2025 intercensal survey. The fertility rate is 2.13 children per woman, just above replacement level.</p>
  ${ageStructureChart(AGE_BANDS_2025)}
  <p class="note">Teal is the band's share of the population; amber is what that share means in people. Bands: UN World Population Prospects 2024.</p>
  ${sourceLine('United Nations, World Population Prospects 2024; BPS SUPAS 2025 for fertility and generations.')}
  <h2>Three facts worth knowing</h2>
  <ul class="facts">
    <li><strong>284.44 million people</strong> in 2025 — fourth in the world, after India, China and the United States.</li>
    <li><strong>68.94%</strong> of people are of working age (SUPAS 2025) — the demographic bonus the country is trying to use before it ages.</li>
    <li><strong>17,024 islands</strong> are officially named, spread over 1,890,180 km² of land — and Java, the smallest of the big islands, holds 55.65% of the people.</li>
  </ul>`;
}

// ---------- Money ----------

export function viewMoney(state) {
  const y = state.year;
  const row = NATIONAL[y];
  const perCap = gdpPerCapita(y);
  return `
  ${sectionHead('Money', 'How big is the economy?', 'Southeast Asia’s largest economy: Rp 23,821 trillion in 2025, growing a little over 5% a year — except for 2020, when the pandemic shrank it.')}
  ${yearNote(y)}
  <div class="stat-grid">
    ${statCard('GDP in ' + y, 'Rp ' + fmtInt(row.gdpNom) + ' trillion', 'Nominal, current prices')}
    ${statCard('GDP per person', 'Rp ' + perCap.toFixed(1) + ' million', 'Worked out from GDP and population, ' + y)}
    ${statCard('Growth', fmtPct(row.growth, 2), 'Real GDP growth, ' + y)}
    ${statCard('Inflation', fmtPct(row.infl, 2), 'December year-on-year, ' + y)}
    ${statCard('GDP in dollars', 'US$1.40 trillion', '2024, World Bank — the latest full year in dollars')}
    ${statCard('Rupiah per dollar', 'Rp 15,855', 'Annual average, 2024, Bank Indonesia')}
  </div>
  <h2>The economy's size, 2015–2025</h2>
  ${barChart(seriesOf('gdpNom').map((p) => ({ label: String(p.year), value: p.value })), { format: (v) => 'Rp ' + fmtInt(v), highlightYear: y, title: 'Nominal GDP in trillion rupiah, 2015 to 2025' })}
  ${sourceLine('BPS-Statistics Indonesia, national accounts.')}
  <h2>Growth, year by year</h2>
  <p>Growth stayed near 5% for a decade, dipped to −2.07% in the pandemic year 2020, bounced back to 5.31% in 2022, and reached 5.11% in 2025.</p>
  ${lineChart(seriesOf('growth'), { format: (v) => v.toFixed(2) + '%', highlightYear: y, color: '#c2571b', fill: 'rgba(194,87,27,0.08)', title: 'Real GDP growth, percent, 2015 to 2025' })}
  ${sourceLine('BPS-Statistics Indonesia, national accounts releases.')}
  <h2>Inflation, year by year</h2>
  <p>Prices rose fastest in 2022 — 5.51% in December, after the fuel-price adjustment — and slowest in 2024, at 1.57%. This is the December year-on-year figure BPS publishes each month; the annual-average figure the World Bank reports is a little different (1.91% for 2025), because it averages the whole year instead of comparing Decembers.</p>
  ${barChart(seriesOf('infl').map((p) => ({ label: String(p.year), value: p.value })), { format: (v) => v.toFixed(2) + '%', highlightYear: y, color: '#c98a2e', title: 'Inflation, December year-on-year, percent, 2015 to 2025' })}
  ${sourceLine('BPS-Statistics Indonesia, consumer price releases.')}
  <h2>What a person produces</h2>
  <p>GDP per person rose from about Rp 45.2 million in 2015 to Rp 83.7 million in 2025 — in dollars, from about US$3,288 to about US$5,083. The line below is the rupiah figure, worked out from nominal GDP and population.</p>
  ${lineChart(YEARS.map((yr) => ({ year: yr, value: gdpPerCapita(yr) })), { format: (v) => 'Rp ' + v.toFixed(0) + 'm', highlightYear: y, title: 'GDP per person in million rupiah, 2015 to 2025' })}
  ${sourceLine('BPS-Statistics Indonesia; per-person figures derived from nominal GDP and population. Dollar figures: BPS release, February 2026.')}
  <p class="note">The rupiah averaged Rp 15,855 to the US dollar in 2024. A weaker rupiah makes the dollar figure smaller even when the rupiah figure grows — which is why this page shows both.</p>`;
}

// ---------- Work ----------

export function viewWork(state) {
  const y = state.year;
  const row = NATIONAL[y];
  const informalSeries = seriesOf('informal');
  return `
  ${sectionHead('Work', 'Who works, and at what?', 'About 148 million Indonesians were working in late 2025. Most of them work without a formal contract — and farming still employs more people than any other sector.')}
  ${yearNote(y)}
  <div class="stat-grid">
    ${statCard('Unemployed in ' + y, fmtPct(row.unemp, 2), 'Open unemployment rate, August ' + y)}
    ${row.informal !== null ? statCard('Informal jobs', fmtPct(row.informal, 2), 'Share of all workers, ' + y) : statCard('Informal jobs', '57.80%', 'Share of all workers, August 2025')}
    ${statCard('Working', '147.91 million', 'Employed people, November 2025, BPS')}
    ${statCard('Labour force', '155.27 million', 'People working or looking for work, November 2025')}
    ${statCard('Average employee pay', 'Rp 3.33 million', 'Per month, November 2025, BPS')}
    ${statCard('Underemployed', '7.81%', 'Working under 35 hours a week and wanting more, November 2025')}
  </div>
  <h2>Unemployment, 2015–2025</h2>
  <p>The rate fell from 6.18% in 2015 to 5.23% in 2019, jumped to 7.07% in the pandemic year 2020, then fell every year after — to 4.85% in August 2025, the lowest in the series.</p>
  ${lineChart(seriesOf('unemp'), { format: (v) => v.toFixed(2) + '%', highlightYear: y, title: 'Open unemployment rate, percent, 2015 to 2025' })}
  ${sourceLine('BPS-Statistics Indonesia, National Labour Force Survey (Sakernas), August each year.')}
  <h2>The informal majority</h2>
  <p>More than half of all workers have no written contract and no social protection. The share rose sharply in 2020, when formal jobs disappeared, and has been falling slowly since.</p>
  ${barChart(informalSeries.map((p) => ({ label: String(p.year), value: p.value })), { format: (v) => v.toFixed(2) + '%', highlightYear: y, color: '#c98a2e', title: 'Share of workers in informal jobs, percent, 2019 to 2025' })}
  ${missingNote('informal work', '2019')}
  ${sourceLine('BPS-Statistics Indonesia, Sakernas, August each year.')}
  <h2>Where the jobs are</h2>
  <p>November 2025, share of all employed people. Farming is still the biggest employer; trade is second; factories are third.</p>
  ${hbarChart(SECTORS_2025.map((s) => ({ label: s.label, value: s.pct })), { format: (v) => v.toFixed(2) + '%', title: 'Employment by sector, November 2025' })}
  ${sourceLine('BPS-Statistics Indonesia, Sakernas, November 2025.')}
  <h2>What work pays</h2>
  <ul class="facts">
    <li><strong>Rp 3.33 million a month</strong> — the average employee's wage in November 2025 (BPS).</li>
    <li><strong>Rp 3.27 million</strong> for a formal-sector worker in 2024, against <strong>Rp 1.95 million</strong> for an informal worker — the pay gap behind the informal share.</li>
    <li><strong>7.35 million people</strong> were unemployed in November 2025, and another <strong>11.6 million</strong> were underemployed in August 2025 — working fewer than 35 hours a week and wanting more.</li>
  </ul>`;
}

// ---------- Daily life ----------

export function viewDaily(state) {
  const y = state.year;
  const row = NATIONAL[y];
  const riceSeries = seriesOf('riceMill');
  const lifeSeries = seriesOf('lifeExp');
  const schoolSeries = seriesOf('mys');
  return `
  ${sectionHead('Daily life', 'What does life cost — and how long, healthy and schooled is it?', 'The price of rice, the price of a litre of petrol, the price of a kilowatt-hour — and the years of life and schooling behind the money.')}
  ${yearNote(y)}
  <div class="stat-grid">
    ${row.riceMill ? statCard('Rice at the mill', fmtRp(row.riceMill) + ' / kg', 'Medium grade, ' + y) : statCard('Rice at the mill', 'Rp 12,997 / kg', 'Medium grade, 2025 average')}
    ${statCard('Rice in the shops', 'Rp 15,400 / kg', 'Medium grade, retail, June 2025')}
    ${statCard('Pertalite petrol', 'Rp 10,000 / litre', 'Subsidised, unchanged since September 2022')}
    ${statCard('Electricity (1,300 VA)', 'Rp 1,444.70 / kWh', 'Household tariff, 2024–2025')}
    ${row.lifeExp ? statCard('Life expectancy', row.lifeExp.toFixed(2) + ' years', 'At birth, ' + y) : statCard('Life expectancy', '74.47 years', 'At birth, 2025')}
    ${row.mys ? statCard('Schooling', row.mys.toFixed(2) + ' years', 'Average years of schooling, age 25+, ' + y) : statCard('Schooling', '9.07 years', 'Average years of schooling, age 25+, 2025')}
  </div>
  <h2>The price of rice</h2>
  <p>Rice is the food the whole country watches. The mill price of medium rice rose from Rp 9,534 a kilo in 2020 to Rp 12,997 in 2025 — up 36% in five years. At retail, a kilo of medium rice cost Rp 15,400 in June 2025.</p>
  ${lineChart(riceSeries, { format: (v) => 'Rp ' + fmtInt(v), highlightYear: y, color: '#c2571b', fill: 'rgba(194,87,27,0.08)', title: 'Medium rice at the mill, rupiah per kg, 2020 to 2025' })}
  ${missingNote('mill rice prices', '2020')}
  ${sourceLine('BPS-Statistics Indonesia; retail price from the National Food Agency price panel.')}
  <h2>Fuel and power</h2>
  <table class="prices">
    <thead><tr><th>Item</th><th>Price</th><th>Since</th></tr></thead>
    <tbody>
      ${PRICES_2025.map((p) => `<tr><td>${p.item}<br><span class="fine">${p.note}</span></td><td><strong>${p.price}</strong></td><td>${p.when}</td></tr>`).join('')}
    </tbody>
  </table>
  <p class="note">Subsidised Pertalite and BioSolar have not changed price since September 2022. The government sets their prices; Pertamax, the unsubsidised grade, moves with the market.</p>
  <h2>Living longer, schooling longer</h2>
  <p>Life expectancy rose every year from 2020 to 2025 — from 73.37 to 74.47 years. Average schooling for people aged 25 and over rose from 8.48 to 9.07 years over the same period, and a child starting school today can expect 13.30 years of it.</p>
  ${lineChart(lifeSeries, { format: (v) => v.toFixed(2) + ' yrs', highlightYear: y, title: 'Life expectancy at birth, years, 2020 to 2025' })}
  ${missingNote('life expectancy in this series', '2020')}
  ${lineChart(schoolSeries, { format: (v) => v.toFixed(2) + ' yrs', highlightYear: y, color: '#c98a2e', fill: 'rgba(201,138,46,0.10)', title: 'Mean years of schooling, age 25 and over, 2020 to 2025' })}
  ${sourceLine('BPS-Statistics Indonesia, Human Development Index release, 5 November 2025.')}
  <h2>Health and poverty, in brief</h2>
  <ul class="facts">
    <li><strong>8.47%</strong> of Indonesians lived below the national poverty line in March 2025 — 23.85 million people, down from 9.03% a year earlier.</li>
    <li><strong>19.8%</strong> of children under five were stunted in 2024, down from 30.8% in 2018 — still about one child in five.</li>
    <li><strong>75.90</strong> is the Human Development Index for 2025, up from 75.02 in 2024 — the "high" category, built from life expectancy, schooling and spending per person.</li>
  </ul>`;
}

// ---------- Provinces ----------

export function provinceDetail(p) {
  const share = (p.pop / PROVINCE_TOTAL_POP) * 100;
  const rank = [...PROVINCES].sort((a, b) => b.pop - a.pop).findIndex((x) => x.name === p.name) + 1;
  const densityRank = [...PROVINCES].sort((a, b) => b.density - a.density).findIndex((x) => x.name === p.name) + 1;
  return `
  <div class="province-card">
    <h2>${p.name} <span class="indo-name">(${p.indo})</span></h2>
    <p class="lede">Capital ${p.capital} · ${p.island} · ranked #${rank} of 38 provinces by population, #${densityRank} of 38 by density.</p>
    <div class="stat-grid">
      ${statCard('Population', fmtInt(p.pop) + ',000', 'Mid-2025 — ' + share.toFixed(2) + '% of Indonesia')}
      ${statCard('Density', fmtInt(p.density) + ' / km²', 'People per square kilometre')}
      ${statCard('Land area', fmtInt(p.area) + ' km²', p.area > 100000 ? 'One of the largest provinces' : p.area < 10000 ? 'One of the smallest provinces' : 'Mid-sized province')}
      ${statCard('Rank by population', '#' + rank + ' of 38', 'By mid-2025 population')}
    </div>
    ${compareBar(p.pop, PROVINCE_MEDIAN_POP, { format: (v) => fmtInt(v) + ',000', label: 'Population vs the median province (' + fmtInt(PROVINCE_MEDIAN_POP) + ',000 people)', refLabel: 'Median province' })}
    <p class="note">How to read this: the teal bar is ${p.name}; the amber line is the median province. ${p.name} has ${(p.pop / PROVINCE_MEDIAN_POP).toFixed(1)}× the population of the median province.</p>
    <p>${p.name === 'Jakarta' ? 'Jakarta is the densest province by far — 16,155 people per km², more than ten times the next densest large province. It is also the smallest, at 662 km².' : ''}${p.name === 'West Java' ? 'West Java is the most populous province: 50.76 million people, 17.8% of the whole country, on 37,053 km².' : ''}${p.name === 'South Papua' ? 'South Papua is the least populous province: 549,700 people on 117,859 km² — about 5 people per km².' : ''}</p>
  </div>`;
}

export function viewProvinces(state) {
  const p = PROVINCES.find((x) => x.name === state.province) || PROVINCES[0];
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const sorted = [...PROVINCES].sort((a, b) => b.pop - a.pop);
  return `
  ${sectionHead('Provinces', 'Pick a province. See its numbers.', 'All 38 provinces, mid-2025. Choose one from the list and the card below re-filters to it; the table at the bottom lists them all, biggest first.')}
  <label class="picker-label" for="province-select">Choose a province</label>
  <select id="province-select" class="picker">
    ${PROVINCES.map((x) => `<option value="${x.name}"${x.name === p.name ? ' selected' : ''}>${x.name} — ${fmtInt(x.pop)},000 people</option>`).join('')}
  </select>
  <div class="sort-row">
    <span>Jump to:</span>
    ${['West Java', 'Jakarta', 'Bali', 'South Papua', 'Papua'].map((n) => `<button class="chip" data-province="${n}">${n}</button>`).join('')}
  </div>
  ${provinceDetail(p)}
  <h2>The ten biggest provinces</h2>
  ${hbarChart(top10.map((x) => ({ label: x.name, value: x.pop })), { format: (v) => fmtInt(v), highlight: p.name, title: 'Ten largest provinces by population, mid-2025' })}
  ${sourceLine('BPS-Statistics Indonesia provincial figures, mid-2025.')}
  <h2>All 38 provinces</h2>
  <p>Sort the table with the buttons. Population and density are mid-2025.</p>
  <div class="sort-row" role="group" aria-label="Sort provinces">
    <button class="chip sort-btn" data-sort="pop">Biggest first</button>
    <button class="chip sort-btn" data-sort="density">Densest first</button>
    <button class="chip sort-btn" data-sort="name">A to Z</button>
  </div>
  <table class="provinces" id="province-table">
    <thead><tr><th>#</th><th>Province</th><th>Capital</th><th>Island</th><th>Population</th><th>Share</th><th>Density / km²</th></tr></thead>
    <tbody>
      ${sorted.map((x, i) => `<tr data-province="${x.name}"><td>${i + 1}</td><td><strong>${x.name}</strong><br><span class="fine">${x.indo}</span></td><td>${x.capital}</td><td>${x.island}</td><td>${fmtInt(x.pop)},000</td><td>${((x.pop / PROVINCE_TOTAL_POP) * 100).toFixed(2)}%</td><td>${fmtInt(x.density)}</td></tr>`).join('')}
    </tbody>
  </table>
  ${sourceLine('BPS-Statistics Indonesia provincial figures, mid-2025, as published in the national provincial table. Populations are rounded to the nearest thousand.')}
  <p class="note">Six provinces hold more than 10 million people each, and five of them are on Java. At the other end, the four Papuan provinces created in 2022 are among the smallest — South Papua has 549,700 people, the fewest of any province.</p>`;
}

// ---------- Sources ----------

export function viewSources() {
  return `
  ${sectionHead('Sources', 'Where every number comes from', 'No figure on this site is invented. Each one below names its publisher and the year it covers. Where two publishers disagree — for example BPS and the UN on the 2025 population — the site says so on the page where the figure appears.')}
  <table class="sources-table">
    <thead><tr><th>Figure</th><th>Source</th><th>Year</th></tr></thead>
    <tbody>
      ${SOURCES.map((s) => `<tr><td>${s.what}</td><td>${s.source}</td><td>${s.year}</td></tr>`).join('')}
    </tbody>
  </table>
  <h2>How to check a figure</h2>
  <ul class="facts">
    <li><strong>BPS-Statistics Indonesia</strong> publishes the population, GDP, inflation, jobs, poverty and Human Development Index figures at bps.go.id, in its press releases and in the Statistical Yearbook of Indonesia.</li>
    <li><strong>Population</strong> has two honest measures: the census count (270.20 million in 2020) and the mid-year projection (284.44 million in 2025). This site uses the projection, and says so.</li>
    <li><strong>Inflation</strong> has two honest measures too: BPS's December year-on-year figure (2.92% for 2025) and the World Bank's annual average (1.91%). This site uses the BPS December figure and labels it.</li>
    <li><strong>Provincial figures</strong> are mid-2025 and come from the national provincial table; the four Papuan provinces created in 2022 are counted separately.</li>
  </ul>
  <h2>About this site</h2>
  <p>Nusantara in Numbers is an original site built for the make.fun "best national statistics site" bounty. Its design, text and charts are its own; its figures are public statistics, credited above. It runs entirely from its own files, with no network requests, and works on a desktop and on a phone.</p>`;
}
