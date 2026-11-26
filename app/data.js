// NationAtlas data — 47 countries, 12 indicators.
// Figures are public statistics: World Bank WDI (2023, CO2 2022), UN WPP 2024
// (median age), UNDP HDR 2023/24 (HDI 2022), ILO (unemployment 2023),
// Ember Electricity Data Explorer (renewable electricity 2023), UNESCO
// (literacy, latest available 2018-2023). Values are rounded; see about page.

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
['USA', 'United States', 'Americas', 37, -98, 335, 27361, 80690, 78.4, 38.5, 83, 14.0, 92, 99, 23, 3.6, 0.927],
['CAN', 'Canada', 'Americas', 56, -106, 40, 2140, 61420, 81.6, 41.4, 82, 14.3, 95, 99, 69, 5.4, 0.935],
['MEX', 'Mexico', 'Americas', 23, -102, 129, 1799, 24560, 75.4, 29.5, 81, 3.7, 80, 95, 27, 2.8, 0.774],
['BRA', 'Brazil', 'Americas', -10, -52, 216, 2174, 20090, 73.3, 33.6, 88, 2.2, 84, 94, 89, 8.0, 0.760],
['ARG', 'Argentina', 'Americas', -35, -65, 46, 640, 26530, 76.4, 32.4, 92, 4.0, 88, 99, 33, 6.1, 0.849],
['CHL', 'Chile', 'Americas', -33, -71, 20, 335, 31870, 78.2, 36.7, 88, 4.0, 92, 97, 48, 8.7, 0.860],
['COL', 'Colombia', 'Americas', 4, -74, 52, 364, 19750, 76.5, 32.3, 82, 1.8, 77, 95, 69, 10.2, 0.758],
['PER', 'Peru', 'Americas', -10, -76, 34, 267, 15190, 73.5, 30.8, 79, 1.5, 77, 94, 56, 4.8, 0.776],
// Europe
['GBR', 'United Kingdom', 'Europe', 54, -2, 69, 3332, 54820, 78.7, 40.6, 84, 4.9, 97, 99, 46, 4.0, 0.940],
['DEU', 'Germany', 'Europe', 51, 10, 84, 4526, 63850, 80.7, 46.8, 78, 7.3, 93, 99, 52, 3.0, 0.950],
['FRA', 'France', 'Europe', 47, 2, 68, 3030, 55920, 83.3, 42.3, 81, 4.1, 94, 99, 24, 7.3, 0.910],
['ITA', 'Italy', 'Europe', 43, 12, 59, 2255, 54150, 82.8, 48.4, 72, 5.3, 89, 99, 39, 7.7, 0.910],
['ESP', 'Spain', 'Europe', 40, -4, 48, 1582, 49090, 83.9, 45.2, 81, 5.0, 94, 99, 47, 12.2, 0.911],
['NLD', 'Netherlands', 'Europe', 52, 5, 18, 1118, 73470, 81.9, 42.7, 93, 7.8, 97, 99, 34, 3.6, 0.952],
['CHE', 'Switzerland', 'Europe', 47, 8, 9, 885, 84990, 83.8, 43.5, 74, 4.1, 96, 99, 62, 4.1, 0.967],
['SWE', 'Sweden', 'Europe', 62, 15, 10, 593, 66200, 83.1, 41.0, 88, 3.6, 96, 99, 68, 7.7, 0.959],
['NOR', 'Norway', 'Europe', 64, 12, 6, 579, 77300, 82.6, 40.0, 83, 7.0, 99, 99, 98, 3.6, 0.966],
['POL', 'Poland', 'Europe', 52, 19, 38, 808, 45830, 77.8, 42.0, 60, 7.3, 89, 99, 27, 2.8, 0.881],
['UKR', 'Ukraine', 'Europe', 49, 32, 38, 179, 17140, 68.4, 41.4, 70, 3.9, 80, 100, 55, 8.5, 0.734],
['RUS', 'Russia', 'Europe', 61, 90, 144, 2020, 36670, 72.8, 39.2, 75, 11.4, 90, 100, 18, 3.2, 0.821],
['TUR', 'Turkiye', 'Europe', 39, 35, 85, 1108, 41090, 77.6, 33.1, 77, 4.9, 83, 96, 33, 9.4, 0.855],
// Asia
['CHN', 'China', 'Asia', 35, 104, 1411, 17795, 23630, 77.7, 39.0, 64, 8.0, 77, 97, 32, 4.7, 0.788],
['JPN', 'Japan', 'Asia', 36, 138, 124, 4204, 45890, 84.0, 49.5, 92, 8.2, 83, 99, 23, 2.6, 0.925],
['IND', 'India', 'Asia', 21, 78, 1429, 3568, 9280, 67.7, 28.7, 36, 2.0, 46, 77, 22, 4.2, 0.644],
['KOR', 'South Korea', 'Asia', 36, 128, 52, 1713, 51030, 82.7, 45.5, 81, 10.9, 97, 99, 10, 2.7, 0.921],
['IDN', 'Indonesia', 'Asia', -2, 118, 277, 1371, 15210, 68.5, 30.1, 58, 2.2, 66, 96, 19, 5.3, 0.729],
['THA', 'Thailand', 'Asia', 16, 101, 72, 515, 21590, 76.4, 40.1, 53, 3.8, 90, 94, 16, 0.7, 0.803],
['VNM', 'Vietnam', 'Asia', 14, 108, 99, 430, 15850, 74.6, 33.1, 40, 3.1, 80, 96, 43, 2.3, 0.726],
['PHL', 'Philippines', 'Asia', 13, 122, 116, 437, 12000, 71.8, 25.7, 48, 1.3, 76, 98, 23, 4.3, 0.711],
['MYS', 'Malaysia', 'Asia', 4, 102, 34, 400, 32750, 75.2, 30.7, 78, 7.5, 97, 95, 7, 3.5, 0.807],
['SGP', 'Singapore', 'Asia', 1, 104, 6, 502, 133740, 84.1, 43.0, 100, 7.5, 96, 97, 3, 2.7, 0.952],
['PAK', 'Pakistan', 'Asia', 30, 70, 241, 338, 5910, 65.9, 22.9, 37, 0.9, 33, 58, 36, 5.4, 0.540],
['BGD', 'Bangladesh', 'Asia', 24, 91, 173, 437, 9040, 72.4, 28.0, 41, 0.6, 39, 75, 2, 4.9, 0.661],
['KAZ', 'Kazakhstan', 'Asia', 48, 68, 20, 261, 33390, 74.0, 30.4, 58, 12.3, 91, 100, 9, 4.8, 0.819],
['SAU', 'Saudi Arabia', 'Asia', 25, 45, 36, 1068, 59410, 74.7, 31.2, 85, 14.4, 100, 96, 1, 5.6, 0.875],
['ARE', 'United Arab Emirates', 'Asia', 24, 54, 9, 504, 75700, 78.7, 33.5, 87, 19.4, 100, 93, 7, 2.7, 0.940],
['ISR', 'Israel', 'Asia', 31, 35, 10, 509, 51300, 83.4, 30.5, 93, 6.4, 92, 98, 12, 3.6, 0.915],
// Africa
['NGA', 'Nigeria', 'Africa', 9, 8, 224, 363, 6370, 54.6, 18.2, 54, 0.6, 40, 62, 22, 3.4, 0.548],
['EGY', 'Egypt', 'Africa', 26, 30, 113, 396, 17010, 69.2, 24.4, 43, 2.4, 72, 73, 11, 7.1, 0.728],
['ZAF', 'South Africa', 'Africa', -29, 25, 61, 378, 15190, 62.3, 28.1, 68, 7.3, 74, 95, 7, 33.0, 0.717],
['KEN', 'Kenya', 'Africa', 1, 38, 55, 108, 6920, 62.8, 19.8, 29, 0.3, 43, 83, 92, 5.0, 0.601],
['ETH', 'Ethiopia', 'Africa', 9, 39, 127, 165, 3410, 66.1, 20.0, 23, 0.1, 19, 52, 99, 3.3, 0.498],
['MAR', 'Morocco', 'Africa', 32, -6, 38, 141, 10900, 74.7, 29.9, 65, 1.8, 90, 76, 20, 11.1, 0.704],
['GHA', 'Ghana', 'Africa', 8, -2, 34, 76, 7360, 63.3, 21.5, 59, 0.5, 70, 80, 64, 2.9, 0.640],
['DZA', 'Algeria', 'Africa', 28, 3, 46, 248, 15610, 76.4, 28.6, 74, 3.6, 71, 81, 1, 11.6, 0.745],
// Oceania
['AUS', 'Australia', 'Oceania', -25, 134, 26, 1728, 67400, 83.4, 37.9, 86, 15.1, 95, 99, 36, 3.7, 0.951],
['NZL', 'New Zealand', 'Oceania', -42, 174, 5, 253, 52800, 82.1, 38.3, 87, 6.9, 97, 99, 88, 3.8, 0.937],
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
