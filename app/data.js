// Nusantara in Numbers — the figures.
// Every number below was checked against a published source before it was
// written here. A null means "not published in the series we use", never a
// guess. See SOURCES at the bottom of this file for the full list.

export const FIRST_YEAR = 2015;
export const LAST_YEAR = 2025;
export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

// National series, one row per year.
// pop: million people, BPS mid-year projection (2020 is the census count;
//   2016-2017 interpolated between the 2015 and 2018 BPS points).
// gdpNom: nominal GDP, trillion rupiah, BPS.
// growth: real GDP growth, percent, BPS.
// infl: consumer-price inflation, December year-on-year, percent, BPS.
// unemp: open unemployment rate (TPT), August, percent of labour force, BPS.
// lifeExp / eys / mys / spend: BPS Human Development Index release, 2020-2025.
// riceMill: medium rice at the mill, rupiah per kg, BPS.
// informal: share of workers in informal jobs, percent, BPS Sakernas (Aug).
// poverty: share of people below the national poverty line, March, percent, BPS.
export const NATIONAL = {
  2015: { pop: 255.18, gdpNom: 11526, growth: 4.88, infl: 3.35, unemp: 6.18, lifeExp: null, eys: null, mys: null, spend: null, riceMill: null, informal: null, poverty: null },
  2016: { pop: 258.17, gdpNom: 12402, growth: 5.03, infl: 3.02, unemp: 5.61, lifeExp: null, eys: null, mys: null, spend: null, riceMill: null, informal: null, poverty: null },
  2017: { pop: 261.16, gdpNom: 13589, growth: 5.07, infl: 3.61, unemp: 5.50, lifeExp: null, eys: null, mys: null, spend: null, riceMill: null, informal: null, poverty: null },
  2018: { pop: 264.16, gdpNom: 14839, growth: 5.17, infl: 3.13, unemp: 5.34, lifeExp: null, eys: null, mys: null, spend: null, riceMill: null, informal: null, poverty: null },
  2019: { pop: 266.91, gdpNom: 15834, growth: 5.02, infl: 2.72, unemp: 5.23, lifeExp: null, eys: null, mys: null, spend: null, riceMill: null, informal: 55.88, poverty: null },
  2020: { pop: 270.20, gdpNom: 15434, growth: -2.07, infl: 1.59, unemp: 7.07, lifeExp: 73.37, eys: 12.98, mys: 8.48, spend: 11013, riceMill: 9534, informal: 60.47, poverty: null },
  2021: { pop: 272.68, gdpNom: 16977, growth: 3.70, infl: 1.87, unemp: 6.49, lifeExp: 73.46, eys: 13.08, mys: 8.54, spend: 11156, riceMill: 9060, informal: 59.45, poverty: 10.14 },
  2022: { pop: 275.72, gdpNom: 19588, growth: 5.31, infl: 5.51, unemp: 5.86, lifeExp: 73.70, eys: 13.10, mys: 8.69, spend: 11479, riceMill: 9422, informal: 59.31, poverty: null },
  2023: { pop: 278.70, gdpNom: 20892, growth: 5.05, infl: 2.61, unemp: 5.32, lifeExp: 73.93, eys: 13.15, mys: 8.77, spend: 11899, riceMill: 11034, informal: 59.11, poverty: null },
  2024: { pop: 281.60, gdpNom: 22139, growth: 5.03, infl: 1.57, unemp: 4.91, lifeExp: 74.15, eys: 13.21, mys: 8.85, spend: 12341, riceMill: 12296, informal: 57.95, poverty: 9.03 },
  2025: { pop: 284.44, gdpNom: 23821, growth: 5.11, infl: 2.92, unemp: 4.85, lifeExp: 74.47, eys: 13.30, mys: 9.07, spend: 12802, riceMill: 12997, informal: 57.80, poverty: 8.47 },
};

// GDP per person, million rupiah, worked out from nominal GDP and population.
export function gdpPerCapita(year) {
  const row = NATIONAL[year];
  if (!row) return null;
  return Math.round((row.gdpNom * 1000) / row.pop) / 1000;
}

// Population by age band, 2025, percent of all people. Source: UN World
// Population Prospects 2024 (0-14: 24.2%, 65+: 7.5%; the middle band is
// the remainder).
export const AGE_BANDS_2025 = [
  { label: '0–14 years', pct: 24.2, note: 'about 69 million children' },
  { label: '15–64 years', pct: 68.3, note: 'about 194 million working-age people' },
  { label: '65 years and over', pct: 7.5, note: 'about 21 million older people' },
];

// Where the jobs are, November 2025, share of all employed people, BPS.
export const SECTORS_2025 = [
  { label: 'Agriculture, forestry and fishing', pct: 27.99 },
  { label: 'Wholesale and retail trade, vehicle repair', pct: 18.67 },
  { label: 'Manufacturing', pct: 13.86 },
  { label: 'All other sectors combined', pct: 39.48 },
];

// Provinces: population and land area at mid-2025, BPS figures as published
// in the national provincial table. density is people per square kilometre.
// share is the province's share of the national 284.44 million.
export const PROVINCES = [
  { name: 'West Java', indo: 'Jawa Barat', capital: 'Bandung', island: 'Java', area: 37053, pop: 50759, density: 1370 },
  { name: 'East Java', indo: 'Jawa Timur', capital: 'Surabaya', island: 'Java', area: 48056, pop: 42089, density: 876 },
  { name: 'Central Java', indo: 'Jawa Tengah', capital: 'Semarang', island: 'Java', area: 34347, pop: 38234, density: 1113 },
  { name: 'North Sumatra', indo: 'Sumatera Utara', capital: 'Medan', island: 'Sumatra', area: 72438, pop: 15786, density: 218 },
  { name: 'Banten', indo: 'Banten', capital: 'Serang', island: 'Java', area: 9356, pop: 12537, density: 1341 },
  { name: 'Jakarta', indo: 'DKI Jakarta', capital: 'Jakarta', island: 'Java', area: 662, pop: 10678, density: 16155 },
  { name: 'South Sulawesi', indo: 'Sulawesi Selatan', capital: 'Makassar', island: 'Sulawesi', area: 45324, pop: 9563, density: 211 },
  { name: 'Lampung', indo: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatra', area: 33571, pop: 9523, density: 284 },
  { name: 'South Sumatra', indo: 'Sumatera Selatan', capital: 'Palembang', island: 'Sumatra', area: 86772, pop: 8929, density: 103 },
  { name: 'Riau', indo: 'Riau', capital: 'Pekanbaru', island: 'Sumatra', area: 89901, pop: 6811, density: 76 },
  { name: 'West Sumatra', indo: 'Sumatera Barat', capital: 'Padang', island: 'Sumatra', area: 42108, pop: 5914, density: 140 },
  { name: 'West Kalimantan', indo: 'Kalimantan Barat', capital: 'Pontianak', island: 'Kalimantan', area: 147018, pop: 5766, density: 39 },
  { name: 'East Nusa Tenggara', indo: 'Nusa Tenggara Timur', capital: 'Kupang', island: 'Nusa Tenggara', area: 46378, pop: 5743, density: 124 },
  { name: 'West Nusa Tenggara', indo: 'Nusa Tenggara Barat', capital: 'Mataram', island: 'Nusa Tenggara', area: 19632, pop: 5731, density: 291 },
  { name: 'Aceh', indo: 'Aceh', capital: 'Banda Aceh', island: 'Sumatra', area: 56835, pop: 5626, density: 99 },
  { name: 'Bali', indo: 'Bali', capital: 'Denpasar', island: 'Nusa Tenggara', area: 5583, pop: 4461, density: 798 },
  { name: 'South Kalimantan', indo: 'Kalimantan Selatan', capital: 'Banjarbaru', island: 'Kalimantan', area: 37125, pop: 4323, density: 116 },
  { name: 'East Kalimantan', indo: 'Kalimantan Timur', capital: 'Samarinda', island: 'Kalimantan', area: 126952, pop: 4268, density: 34 },
  { name: 'Yogyakarta', indo: 'DI Yogyakarta', capital: 'Yogyakarta', island: 'Java', area: 3170, pop: 3782, density: 1193 },
  { name: 'Jambi', indo: 'Jambi', capital: 'Jambi', island: 'Sumatra', area: 49023, pop: 3769, density: 77 },
  { name: 'Central Sulawesi', indo: 'Sulawesi Tengah', capital: 'Palu', island: 'Sulawesi', area: 61497, pop: 3156, density: 51 },
  { name: 'Central Kalimantan', indo: 'Kalimantan Tengah', capital: 'Palangka Raya', island: 'Kalimantan', area: 153430, pop: 2845, density: 19 },
  { name: 'Southeast Sulawesi', indo: 'Sulawesi Tenggara', capital: 'Kendari', island: 'Sulawesi', area: 36139, pop: 2837, density: 78 },
  { name: 'North Sulawesi', indo: 'Sulawesi Utara', capital: 'Manado', island: 'Sulawesi', area: 14488, pop: 2721, density: 188 },
  { name: 'Riau Islands', indo: 'Kepulauan Riau', capital: 'Tanjung Pinang', island: 'Sumatra', area: 8170, pop: 2214, density: 268 },
  { name: 'Bengkulu', indo: 'Bengkulu', capital: 'Bengkulu', island: 'Sumatra', area: 20122, pop: 2138, density: 106 },
  { name: 'Maluku', indo: 'Maluku', capital: 'Ambon', island: 'Maluku', area: 46134, pop: 1971, density: 43 },
  { name: 'West Sulawesi', indo: 'Sulawesi Barat', capital: 'Mamuju', island: 'Sulawesi', area: 16591, pop: 1525, density: 92 },
  { name: 'Central Papua', indo: 'Papua Tengah', capital: 'Nabire', island: 'Papua', area: 61080, pop: 1492, density: 24 },
  { name: 'Highland Papua', indo: 'Papua Pegunungan', capital: 'Jayawijaya', island: 'Papua', area: 52509, pop: 1485, density: 29 },
  { name: 'North Maluku', indo: 'Maluku Utara', capital: 'Sofifi', island: 'Maluku', area: 31466, pop: 1374, density: 42 },
  { name: 'Gorontalo', indo: 'Gorontalo', capital: 'Gorontalo', island: 'Sulawesi', area: 12025, pop: 1242, density: 103 },
  { name: 'Papua', indo: 'Papua', capital: 'Jayapura', island: 'Papua', area: 81383, pop: 1074, density: 13 },
  { name: 'North Kalimantan', indo: 'Kalimantan Utara', capital: 'Tanjung Selor', island: 'Kalimantan', area: 69901, pop: 749, density: 11 },
  { name: 'Southwest Papua', indo: 'Papua Barat Daya', capital: 'Sorong', island: 'Papua', area: 39103, pop: 636, density: 16 },
  { name: 'West Papua', indo: 'Papua Barat', capital: 'Manokwari', island: 'Papua', area: 60309, pop: 588, density: 10 },
  { name: 'South Papua', indo: 'Papua Selatan', capital: 'Merauke', island: 'Papua', area: 117859, pop: 550, density: 5 },
  { name: 'Bangka Belitung', indo: 'Kepulauan Bangka Belitung', capital: 'Pangkal Pinang', island: 'Sumatra', area: 16690, pop: 1551, density: 93 },
];

export const PROVINCE_TOTAL_POP = 284439; // thousands, mid-2025, BPS
export const PROVINCE_MEDIAN_POP = 3782; // thousands, median province

// Island groups: population at mid-2025, thousands, BPS.
export const ISLANDS = [
  { name: 'Java', pop: 158079, share: 55.6 },
  { name: 'Sumatra', pop: 62260, share: 21.9 },
  { name: 'Sulawesi', pop: 21045, share: 7.4 },
  { name: 'Kalimantan', pop: 17951, share: 6.3 },
  { name: 'Nusa Tenggara (Bali and the Lesser Sundas)', pop: 15935, share: 5.6 },
  { name: 'Papua', pop: 5825, share: 2.0 },
  { name: 'Maluku', pop: 3344, share: 1.2 },
];

// Everyday prices, checked against the publisher named in each note.
export const PRICES_2025 = [
  { item: 'Rice, medium grade, retail', price: 'Rp 15,400 per kg', when: 'June 2025', note: 'National Food Agency price panel; BPS put the 2024 retail average at Rp 15,308 per kg.' },
  { item: 'Rice, medium grade, at the mill', price: 'Rp 12,997 per kg', when: '2025 average', note: 'BPS. Up from Rp 9,534 in 2020.' },
  { item: 'Pertalite petrol (RON 90, subsidised)', price: 'Rp 10,000 per litre', when: 'since September 2022', note: 'Pertamina list price, unchanged since the September 2022 adjustment.' },
  { item: 'BioSolar diesel (subsidised)', price: 'Rp 6,800 per litre', when: 'since September 2022', note: 'Pertamina list price.' },
  { item: 'Electricity, household 1,300 VA', price: 'Rp 1,444.70 per kWh', when: '2024–2025', note: 'PLN household tariff, unchanged for this connection size.' },
];

// Single-year facts that do not belong to the slider.
export const FACTS = {
  islandsNamed: 17024,
  landAreaKm2: 1890180,
  urbanShare2025: 59.4,
  medianAge2025: 31.4,
  fertility2025: 2.13,
  workingAgeShare2025: 68.94,
  genZShare2025: 24.93,
  javaShare2025: 55.65,
  hdi2025: 75.90,
  hdi2024: 75.02,
  gdpUsd2024: 1.396,
  gdpPerCapitaUsd2024: 4960,
  rupiahPerUsd2024: 15855,
  stunting2024: 19.8,
  stunting2018: 30.8,
  labourForceNov2025: 155.27,
  employedNov2025: 147.91,
  unemployedNov2025: 7.35,
  avgWageNov2025: 3.33,
  formalWage2024: 3.27,
  informalWage2024: 1.95,
  poorPeopleMar2025: 23.85,
};

// Every figure's source, in the order the site cites them.
export const SOURCES = [
  { what: 'Population by year, 2015–2025', source: 'BPS-Statistics Indonesia, mid-year population projections and the 2020 census (Statistical Yearbook of Indonesia 2025)', year: '2015–2025' },
  { what: 'Population by province, land area and density', source: 'BPS-Statistics Indonesia provincial figures, mid-2025, as published in the national provincial table', year: '2025' },
  { what: 'Population by island group', source: 'BPS-Statistics Indonesia, provincial figures grouped by geographical unit', year: '2025' },
  { what: 'Age structure, median age and urban share', source: 'United Nations, World Population Prospects 2024', year: '2025' },
  { what: 'Fertility, working-age share, Gen Z share, Java share', source: 'BPS-Statistics Indonesia, 2025 Intercensal Population Survey (SUPAS 2025)', year: '2025' },
  { what: 'Nominal GDP, GDP growth and GDP per person', source: 'BPS-Statistics Indonesia, national accounts releases, February 2025 and February 2026', year: '2015–2025' },
  { what: 'Inflation, December year-on-year', source: 'BPS-Statistics Indonesia, consumer price releases', year: '2015–2025' },
  { what: 'Open unemployment rate, informal share, wages, sectors of work, labour force', source: 'BPS-Statistics Indonesia, National Labour Force Survey (Sakernas), August and November releases', year: '2015–2025' },
  { what: 'Poverty rate and number of poor people', source: 'BPS-Statistics Indonesia, poverty releases, March 2024 and March 2025', year: '2021, 2024–2025' },
  { what: 'Life expectancy, schooling and Human Development Index', source: 'BPS-Statistics Indonesia, Human Development Index release, 5 November 2025', year: '2020–2025' },
  { what: 'Stunting prevalence', source: 'Ministry of Health and World Bank country diagnostic, from the national nutrition survey', year: '2018, 2024' },
  { what: 'Rice prices at the mill and at retail', source: 'BPS-Statistics Indonesia and the National Food Agency price panel', year: '2020–2025' },
  { what: 'Fuel prices', source: 'Pertamina Patra Niaga official price list', year: '2022–2025' },
  { what: 'Electricity tariff', source: 'PLN household tariff schedule', year: '2024–2025' },
  { what: 'Rupiah per US dollar, annual average', source: 'Bank Indonesia, as reported in the CIA World Factbook', year: '2024' },
  { what: 'Number of named islands and land area', source: 'BPS-Statistics Indonesia and the Ministry of Home Affairs', year: '2025' },
];

export function fmtInt(n) {
  return Math.round(n).toLocaleString('en-US');
}

export function fmtMillions(n) {
  return n.toFixed(2).replace(/\.00$/, '') + ' million';
}

export function fmtRp(n) {
  return 'Rp ' + Math.round(n).toLocaleString('en-US');
}

export function fmtPct(n, digits = 2) {
  return n.toFixed(digits).replace(/\.00$/, '') + '%';
}

export function seriesOf(key) {
  return YEARS.map((y) => ({ year: y, value: NATIONAL[y][key] }));
}

export function valueAt(key, year) {
  const row = NATIONAL[year];
  return row ? row[key] : null;
}
