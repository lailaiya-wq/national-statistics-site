// NationAtlas data — 87 countries, 12 indicators.
// Figures are public statistics: World Bank WDI (2023; the CO2 per-capita
// series was archived by the Bank, so CO2 is the published 2022 series),
// UN WPP 2024 (median age), UNDP HDR 2023/24 (HDI 2022), ILO
// (unemployment 2023), Ember Electricity Data Explorer (renewable
// electricity 2023), UNESCO (literacy, latest available 2018-2023).
// Values are rounded; see about page. Ukraine's renewable share is
// Ember's latest available (2022): Ember has no 2023 data for Ukraine.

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
['ECU', 'Ecuador', 'Americas', -1, -78, 18, 121, 15907, 77.4, 29, 63, 2.3, 73, 93, 78, 3.8, 0.759],
['BOL', 'Bolivia', 'Americas', -17, -64, 12, 52, 12903, 68.6, 25.5, 71, 1.8, 77, 93, 74, 3.5, 0.721],
['PRY', 'Paraguay', 'Americas', -23, -58, 7, 43, 17585, 73.8, 27, 69, 1.1, 78, 95, 100, 5.6, 0.717],
['URY', 'Uruguay', 'Americas', -33, -56, 3, 79, 34546, 78.1, 35.8, 96, 1.7, 91, 99, 97, 7.9, 0.809],
['GTM', 'Guatemala', 'Americas', 15, -90, 18, 104, 13752, 72.6, 24.8, 56, 1.1, 57, 82, 72, 2.5, 0.629],
['DOM', 'Dominican Republic', 'Americas', 19, -70, 11, 120, 25861, 73.7, 28.1, 72, 2.1, 86, 95, 22, 5.1, 0.775],
['CRI', 'Costa Rica', 'Americas', 10, -84, 5, 88, 29248, 80.8, 33.7, 79, 1.6, 85, 98, 99, 7.7, 0.806],
['PAN', 'Panama', 'Americas', 9, -80, 4, 84, 39846, 79.6, 30.1, 66, 2.3, 69, 96, 68, 6.5, 0.793],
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
['AUT', 'Austria', 'Europe', 48, 15, 9, 517, 74261, 81.8, 44, 69, 6.7, 95, 99, 79, 5.1, 0.926],
['BEL', 'Belgium', 'Europe', 51, 4, 12, 651, 72630, 82.4, 41.7, 88, 7.4, 95, 99, 25, 5.5, 0.942],
['DNK', 'Denmark', 'Europe', 56, 10, 6, 405, 77425, 81.8, 41.4, 89, 4.9, 99, 99, 85, 5.1, 0.948],
['FIN', 'Finland', 'Europe', 62, 26, 6, 295, 63467, 81.6, 43, 74, 6.6, 94, 99, 51, 7.2, 0.942],
['GRC', 'Greece', 'Europe', 39, 22, 10, 243, 42614, 81.7, 46.5, 79, 5.4, 85, 98, 47, 10.8, 0.895],
['IRL', 'Ireland', 'Europe', 53, -8, 5, 567, 133440, 82.8, 38.9, 64, 6.6, 97, 99, 45, 4.3, 0.945],
['PRT', 'Portugal', 'Europe', 39, -8, 11, 292, 49800, 82.3, 46.7, 61, 4.2, 86, 96, 77, 6.5, 0.874],
['CZE', 'Czechia', 'Europe', 50, 15, 11, 345, 56062, 79.8, 43.6, 73, 8.9, 86, 99, 17, 2.6, 0.895],
['HUN', 'Hungary', 'Europe', 47, 19, 10, 213, 46376, 76.6, 43.6, 70, 4.6, 91, 99, 19, 4.1, 0.854],
['ROU', 'Romania', 'Europe', 46, 25, 19, 348, 45982, 76.4, 43.3, 52, 3.7, 89, 99, 50, 5.6, 0.821],
['BGR', 'Bulgaria', 'Europe', 43, 25, 6, 102, 38829, 75.8, 44.7, 74, 5.9, 80, 99, 29, 4.2, 0.799],
['HRV', 'Croatia', 'Europe', 45, 16, 4, 86, 47760, 78.5, 44.3, 57, 3.9, 83, 99, 66, 6, 0.872],
['SVK', 'Slovakia', 'Europe', 49, 20, 5, 134, 45865, 78.1, 41.2, 53, 5.6, 87, 99, 26, 5.8, 0.86],
['SVN', 'Slovenia', 'Europe', 46, 15, 2, 69, 56151, 81.9, 44.1, 56, 6.1, 90, 100, 38, 3.7, 0.926],
['LTU', 'Lithuania', 'Europe', 55, 24, 3, 80, 52720, 77.3, 43.9, 69, 4.3, 89, 100, 79, 6.9, 0.879],
['LVA', 'Latvia', 'Europe', 57, 25, 2, 43, 42784, 75.4, 44.3, 68, 3.5, 92, 100, 72, 6.5, 0.879],
['EST', 'Estonia', 'Europe', 59, 25, 1, 41, 48848, 78.8, 42.8, 71, 6.2, 93, 100, 41, 6.4, 0.897],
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
['KWT', 'Kuwait', 'Asia', 29, 48, 5, 165, 53083, 83.2, 29.2, 100, 22.5, 100, 96, 0, 2.1, 0.845],
['QAT', 'Qatar', 'Asia', 25, 51, 3, 213, 129025, 82.4, 32.9, 99, 35.3, 98, 97, 0, 0.1, 0.855],
['OMN', 'Oman', 'Asia', 21, 57, 5, 106, 41980, 80, 30.3, 80, 15.7, 95, 96, 1, 3.2, 0.816],
['JOR', 'Jordan', 'Asia', 31, 36, 11, 56, 11451, 77.8, 24.3, 93, 2.4, 93, 98, 26, 17.9, 0.736],
['UZB', 'Uzbekistan', 'Asia', 42, 64, 36, 108, 11679, 72.4, 28.8, 51, 3.4, 89, 100, 12, 5, 0.733],
['KHM', 'Cambodia', 'Asia', 13, 105, 17, 42, 7437, 70.7, 26.5, 41, 0.7, 69, 84, 52, 0.6, 0.6],
['NPL', 'Nepal', 'Asia', 28, 84, 30, 41, 5400, 70.4, 25.6, 67, 0.5, 46, 68, 100, 11.3, 0.601],
['LKA', 'Sri Lanka', 'Asia', 7, 81, 22, 84, 14512, 77.5, 33.6, 20, 0.8, 51, 92, 55, 4.3, 0.78],
// Africa
['NGA', 'Nigeria', 'Africa', 9, 8, 228, 487, 8712, 54.5, 18.2, 62, 0.6, 40, 62, 23, 3.1, 0.548],
['EGY', 'Egypt', 'Africa', 26, 30, 115, 396, 18540, 71.6, 24.4, 43, 2.4, 74, 73, 12, 6.8, 0.728],
['ZAF', 'South Africa', 'Africa', -29, 25, 63, 381, 15212, 66.1, 28.1, 64, 7.3, 78, 95, 12, 32.1, 0.717],
['KEN', 'Kenya', 'Africa', 1, 38, 55, 108, 6322, 63.6, 19.8, 32, 0.3, 32, 83, 90, 5.4, 0.601],
['ETH', 'Ethiopia', 'Africa', 9, 39, 129, 136, 3063, 67.3, 20.0, 23, 0.1, 20, 52, 100, 3.4, 0.498],
['MAR', 'Morocco', 'Africa', 32, -6, 38, 146, 9903, 75.3, 29.9, 63, 1.8, 91, 76, 22, 8.9, 0.704],
['GHA', 'Ghana', 'Africa', 8, -2, 34, 81, 7563, 65.5, 21.5, 58, 0.5, 71, 80, 39, 2.8, 0.640],
['DZA', 'Algeria', 'Africa', 28, 3, 46, 248, 16838, 76.3, 28.6, 75, 3.6, 76, 81, 1, 11.6, 0.745],
['CIV', 'Côte d’Ivoire', 'Africa', 7, -5, 31, 81, 7243, 61.9, 18.6, 53, 0.4, 41, 47, 62, 2.6, 0.534],
['SEN', 'Senegal', 'Africa', 14, -16, 18, 31, 4782, 68.7, 19.1, 55, 0.7, 59, 56, 17, 3.3, 0.511],
['CMR', 'Cameroon', 'Africa', 5, 13, 28, 49, 5415, 63.7, 18.4, 55, 0.3, 42, 77, 74, 3.5, 0.587],
['AGO', 'Angola', 'Africa', -13, 18, 37, 106, 9550, 64.6, 15.8, 70, 0.9, 38, 71, 66, 14.6, 0.591],
['TZA', 'Tanzania', 'Africa', -6, 35, 67, 79, 4022, 67, 17.3, 35, 0.2, 28, 78, 91, 2.6, 0.549],
['UGA', 'Uganda', 'Africa', 1, 32, 49, 49, 3100, 68.3, 16.6, 31, 0.1, 9, 77, 96, 2.9, 0.582],
['ZMB', 'Zambia', 'Africa', -13, 28, 21, 28, 4080, 66.3, 16.9, 45, 0.3, 16, 87, 85, 11.5, 0.569],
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
