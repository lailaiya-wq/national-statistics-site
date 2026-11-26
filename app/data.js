// NationAtlas data — 47 countries, 12 indicators.
// Figures are public statistics: World Bank WDI (2023, CO2 2022), UN WPP 2024
// (median age), UNDP HDR 2023/24 (HDI 2022), ILO (unemployment 2023),
// Ember Electricity Data Explorer (renewable electricity 2023), UNESCO
// (literacy, latest available 2018-2023). Values are rounded; see about page.
// Ukraine's renewable share is Ember's latest available (2022): Ember has
// no 2023 data for Ukraine.

export const INDICATORS = [
  { key: 'pop',    label: 'Population',            unit: 'million', year: 2023, source: 'World Bank', decimals: 0, higher: 'bigger' },
  { key: 'gdp',    label: 'GDP',                   unit: 'US$ bn',  year: 2023, source: 'World Bank', decimals: 0, higher: 'bigger' },
  { key: 'gdppp',  label: 'GDP per capita (PPP)',  unit: 'int$',    year: 2023, source: 'World Bank', decimals: 0, higher: 'bigger' },
  { key: 'life',   label: 'Life expectancy',       unit: 'years',   year: 2023, source: 'World Bank', decimals: 1, higher: 'bigger' },
  { key: 'medage', label: 'Median age',            unit: 'years',   year: 2024, source: 'UN WPP',     decimals: 1, higher: 'none' },
  { key: 'urban',  label: 'Urban population',      unit: '%',       year: 2023, source: 'World Bank', decimals: 0, higher: 'none' },
  { key: 'co2',    label: 'CO2 per capita',        unit: 'tonnes',  year: 2022, source: 'World Bank', decimals: 1, higher: 'smaller' },
  { key: 'net',    label: 'Internet users',        unit: '%',       year: 2023, source: 'World Bank', decimals: 0, higher: 'bigger' },
  { key: 'lit',    label: 'Adult literacy',        unit: '%',       year: 'latest', source: 'UNESCO', decimals: 0, higher: 'bigger' },
  { key: 'renew',  label: 'Renewable electricity', unit: '%',       year: 2023, source: 'Ember',      decimals: 0, higher: 'bigger' },
  { key: 'unemp',  label: 'Unemployment',          unit: '%',       year: 2023, source: 'ILO',        decimals: 1, higher: 'smaller' },
  { key: 'hdi',    label: 'Human Development Index', unit: '0-1',   year: 2022, source: 'UNDP',       decimals: 3, higher: 'bigger' },
];

export const REGIONS = {
  Americas: '#0e7c7b',
  Europe:   '#2f5d8a',
  Asia:     '#c07a1a',
  Africa:   '#7a5ea3',
  Oceania:  '#4a8f3c',
};

// [code, name, region, lat, lon, pop, gdp, gdppp, life, medage, urban, co2, net, lit, renew, unemp, hdi]
export const COUNTRIES = [
// Americas
['USA', 'United States', 'Americas', 37, -98, 337, 27812, 82587, 78.4, 38.5, 80, 14.0, 94, 99, 23, 3.6, 0.927],
['CAN', 'Canada', 'Americas', 56, -106, 40, 2197, 64962, 81.6, 41.4, 83, 14.3, 94, 99, 65, 5.4, 0.935],
['MEX', 'Mexico', 'Americas', 23, -102, 130, 1794, 25188, 75.1, 29.5, 79, 3.7, 81, 95, 20, 2.8, 0.774],
['BRA', 'Brazil', 'Americas', -10, -52, 211, 2191, 21193, 75.8, 33.6, 88, 2.2, 84, 94, 89, 7.9, 0.760],
['ARG', 'Argentina', 'Americas', -35, -65, 46, 649, 30246, 77.4, 32.4, 92, 4.0, 89, 99, 35, 6.1, 0.849],
['CHL', 'Chile', 'Americas', -33, -71, 20, 336, 33174, 81.2, 36.7, 89, 4.0, 94, 97, 63, 9.0, 0.860],
['COL', 'Colombia', 'Americas', 4, -74, 52, 367, 21282, 77.7, 32.3, 78, 1.8, 77, 95, 67, 9.6, 0.758],
['PER', 'Peru', 'Americas', -10, -76, 34, 268, 17042, 77.7, 30.8, 85, 1.5, 79, 94, 54, 4.9, 0.776],
// Europe
['GBR', 'United Kingdom', 'Europe', 54, -2, 69, 3421, 60787, 81.2, 40.6, 83, 4.9, 95, 99, 46, 4.0, 0.940],
['DEU', 'Germany', 'Europe', 51, 10, 83, 4562, 72262, 81.0, 46.8, 82, 7.3, 92, 99, 55, 3.1, 0.950],
['FRA', 'France', 'Europe', 47, 2, 68, 3056, 60927, 82.8, 42.3, 79, 4.1, 87, 99, 27, 7.3, 0.910],
['ITA', 'Italy', 'Europe', 43, 12, 59, 2317, 60350, 83.4, 48.4, 70, 5.3, 87, 99, 45, 7.6, 0.910],
['ESP', 'Spain', 'Europe', 40, -4, 48, 1619, 55661, 83.9, 45.2, 80, 5.0, 95, 99, 52, 12.2, 0.911],
['NLD', 'Netherlands', 'Europe', 52, 5, 18, 1135, 80392, 81.9, 42.7, 95, 7.8, 97, 99, 47, 3.5, 0.952],
['CHE', 'Switzerland', 'Europe', 47, 8, 9, 928, 93940, 84.2, 43.5, 85, 4.1, 97, 99, 63, 4.0, 0.967],
['SWE', 'Sweden', 'Europe', 62, 15, 11, 579, 68458, 83.3, 41.0, 89, 3.6, 96, 99, 69, 7.6, 0.959],
['NOR', 'Norway', 'Europe', 64, 12, 6, 502, 107768, 83.0, 40.0, 83, 7.0, 99, 99, 98, 3.6, 0.966],
['POL', 'Poland', 'Europe', 52, 19, 37, 812, 48473, 78.3, 42.0, 60, 7.3, 86, 99, 28, 2.7, 0.881],
['UKR', 'Ukraine', 'Europe', 49, 32, 38, 181, 17680, 73.4, 41.4, 69, 3.9, 82, 100, 16, 8.5, 0.734],
['RUS', 'Russia', 'Europe', 61, 90, 144, 2046, 44299, 73.3, 39.2, 75, 11.4, 92, 100, 18, 3.1, 0.821],
['TUR', 'Turkiye', 'Europe', 39, 35, 85, 1141, 43196, 77.2, 33.1, 89, 4.9, 86, 96, 42, 9.4, 0.855],
// Asia
['CHN', 'China', 'Asia', 35, 104, 1411, 18270, 25200, 78.0, 39.0, 66, 8.0, 91, 97, 31, 4.7, 0.788],
['JPN', 'Japan', 'Asia', 36, 138, 125, 4385, 52726, 84.0, 49.5, 92, 8.2, 85, 99, 22, 2.6, 0.925],
['IND', 'India', 'Asia', 21, 78, 1438, 3501, 9853, 72.0, 28.7, 35, 2.0, 60, 77, 19, 4.2, 0.644],
['KOR', 'South Korea', 'Asia', 36, 128, 52, 1845, 57430, 83.4, 45.5, 81, 10.9, 97, 99, 10, 2.7, 0.921],
['IDN', 'Indonesia', 'Asia', -2, 118, 281, 1371, 15428, 71.1, 30.1, 58, 2.2, 69, 96, 19, 3.3, 0.729],
['THA', 'Thailand', 'Asia', 16, 101, 72, 517, 23598, 76.4, 40.1, 61, 3.8, 90, 94, 16, 0.7, 0.803],
['VNM', 'Vietnam', 'Asia', 14, 108, 100, 434, 15034, 74.6, 33.1, 38, 3.1, 78, 96, 43, 1.6, 0.726],
['PHL', 'Philippines', 'Asia', 13, 122, 115, 437, 10995, 69.8, 25.7, 55, 1.3, 78, 98, 21, 2.2, 0.711],
['MYS', 'Malaysia', 'Asia', 4, 102, 35, 400, 36497, 76.7, 30.7, 76, 7.5, 98, 95, 19, 3.9, 0.807],
['SGP', 'Singapore', 'Asia', 1, 104, 6, 511, 144728, 83.1, 43.0, 100, 7.5, 94, 97, 5, 3.4, 0.952],
['PAK', 'Pakistan', 'Asia', 30, 70, 248, 337, 6019, 67.6, 22.9, 39, 0.9, 33, 58, 33, 5.2, 0.540],
['BGD', 'Bangladesh', 'Asia', 24, 91, 171, 437, 9155, 74.7, 28.0, 32, 0.6, 45, 75, 2, 3.4, 0.661],
['KAZ', 'Kazakhstan', 'Asia', 48, 68, 20, 262, 38547, 74.4, 30.4, 62, 12.3, 93, 100, 13, 4.8, 0.819],
['SAU', 'Saudi Arabia', 'Asia', 25, 45, 34, 1219, 71624, 78.7, 31.2, 84, 14.4, 100, 96, 1, 4.0, 0.875],
['ARE', 'United Arab Emirates', 'Asia', 24, 54, 10, 523, 78020, 82.9, 33.5, 86, 19.4, 100, 93, 9, 2.2, 0.940],
['ISR', 'Israel', 'Asia', 31, 35, 10, 513, 55301, 83.2, 30.5, 92, 6.4, 87, 98, 12, 3.4, 0.915],
// Africa
['NGA', 'Nigeria', 'Africa', 9, 8, 228, 487, 8712, 54.5, 18.2, 62, 0.6, 40, 62, 23, 3.1, 0.548],
['EGY', 'Egypt', 'Africa', 26, 30, 115, 396, 18540, 71.6, 24.4, 43, 2.4, 74, 73, 12, 6.8, 0.728],
['ZAF', 'South Africa', 'Africa', -29, 25, 63, 381, 15212, 66.1, 28.1, 64, 7.3, 78, 95, 12, 32.1, 0.717],
['KEN', 'Kenya', 'Africa', 1, 38, 55, 108, 6322, 63.6, 19.8, 32, 0.3, 32, 83, 90, 5.4, 0.601],
['ETH', 'Ethiopia', 'Africa', 9, 39, 129, 136, 3063, 67.3, 20.0, 23, 0.1, 20, 52, 100, 3.4, 0.498],
['MAR', 'Morocco', 'Africa', 32, -6, 38, 146, 9903, 75.3, 29.9, 63, 1.8, 91, 76, 22, 8.9, 0.704],
['GHA', 'Ghana', 'Africa', 8, -2, 34, 81, 7563, 65.5, 21.5, 58, 0.5, 71, 80, 39, 2.8, 0.640],
['DZA', 'Algeria', 'Africa', 28, 3, 46, 248, 16838, 76.3, 28.6, 75, 3.6, 76, 81, 1, 11.6, 0.745],
// Oceania
['AUS', 'Australia', 'Oceania', -25, 134, 27, 1734, 72273, 83.1, 37.9, 87, 15.1, 96, 99, 35, 3.7, 0.951],
['NZL', 'New Zealand', 'Oceania', -42, 174, 5, 256, 54950, 81.8, 38.3, 84, 6.9, 93, 99, 90, 3.7, 0.937],
];

// Turn a row into a named object: {code, name, region, lat, lon, pop, gdp, ...}
export function toCountry(row) {
  const c = { code: row[0], name: row[1], region: row[2], lat: row[3], lon: row[4] };
  INDICATORS.forEach((ind, i) => { c[ind.key] = row[5 + i]; });
  return c;
}

export const ALL = COUNTRIES.map(toCountry);
export const BY_CODE = Object.fromEntries(ALL.map((c) => [c.code, c]));

// Median of an indicator across all countries (for the "vs world" bars).
export function medianOf(key) {
  const vals = ALL.map((c) => c[key]).sort((a, b) => a - b);
  const mid = Math.floor(vals.length / 2);
  return vals.length % 2 ? vals[mid] : (vals[mid - 1] + vals[mid]) / 2;
}

// Rank of a country on an indicator (1 = best by the indicator's direction).
export function rankOf(code, key) {
  const ind = INDICATORS.find((i) => i.key === key);
  const sorted = [...ALL].sort((a, b) =>
    ind.higher === 'smaller' ? a[key] - b[key] : b[key] - a[key]);
  return sorted.findIndex((c) => c.code === code) + 1;
}
