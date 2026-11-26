// NationAtlas data: public statistics for 24 countries.
// Figures are rounded approximations from the World Bank World Development
// Indicators (2024, unless noted) and the IMF World Economic Outlook (2024).
// Life expectancy is 2023 (World Bank). CO2 per head is 2023 (Global Carbon
// Budget / Our World in Data). Every figure on the site carries its year and
// source; see the Methodology page in the app.

export const INDICATORS = [
  { key: 'population', label: 'Population', unit: 'million', year: 2024, source: 'World Bank WDI', format: 'millions', blurb: 'People living in the country at mid-year.' },
  { key: 'gdp', label: 'GDP', unit: 'US$ billion', year: 2024, source: 'World Bank WDI', format: 'billions', blurb: 'Gross domestic product at current market prices.' },
  { key: 'gdpPerCapita', label: 'GDP per capita', unit: 'US$', year: 2024, source: 'World Bank WDI', format: 'dollars', blurb: 'GDP divided by mid-year population.' },
  { key: 'inflation', label: 'Inflation', unit: '% per year', year: 2024, source: 'IMF WEO / World Bank', format: 'percent', blurb: 'Consumer prices, annual average change.' },
  { key: 'unemployment', label: 'Unemployment', unit: '% of labour force', year: 2024, source: 'World Bank WDI (ILO modelled)', format: 'percent', blurb: 'Share of the labour force without work but available and seeking it.' },
  { key: 'lifeExpectancy', label: 'Life expectancy', unit: 'years', year: 2023, source: 'World Bank WDI', format: 'years', blurb: 'Years a newborn would live at current mortality rates.' },
  { key: 'co2PerCapita', label: 'CO2 per person', unit: 'tonnes / year', year: 2023, source: 'Global Carbon Budget', format: 'tonnes', blurb: 'Fossil CO2 emissions per person.' },
];

// population: millions, 2024. pop2015: millions, 2015.
// gdp: US$ billion, 2024. gdp2015 / gdp2020: US$ billion.
// gdpPerCapita: US$, 2024. inflation / unemployment: %, 2024.
// lifeExpectancy: years, 2023. co2PerCapita: tonnes, 2023.
export const COUNTRIES = [
  { code: 'CHN', name: 'China', region: 'Asia', population: 1411, pop2015: 1379, gdp: 18532, gdp2015: 11139, gdp2020: 14687, gdpPerCapita: 13130, inflation: 0.2, unemployment: 5.1, lifeExpectancy: 78.6, co2PerCapita: 8.0 },
  { code: 'IND', name: 'India', region: 'Asia', population: 1450, pop2015: 1322, gdp: 3913, gdp2015: 2104, gdp2020: 2674, gdpPerCapita: 2700, inflation: 4.7, unemployment: 4.9, lifeExpectancy: 68.0, co2PerCapita: 2.0 },
  { code: 'USA', name: 'United States', region: 'Americas', population: 340, pop2015: 321, gdp: 29184, gdp2015: 18209, gdp2020: 21064, gdpPerCapita: 85800, inflation: 2.9, unemployment: 4.0, lifeExpectancy: 78.4, co2PerCapita: 13.8 },
  { code: 'IDN', name: 'Indonesia', region: 'Asia', population: 283, pop2015: 258, gdp: 1403, gdp2015: 861, gdp2020: 1059, gdpPerCapita: 4960, inflation: 2.3, unemployment: 4.9, lifeExpectancy: 71.3, co2PerCapita: 2.3 },
  { code: 'PAK', name: 'Pakistan', region: 'Asia', population: 251, pop2015: 213, gdp: 373, gdp2015: 270, gdp2020: 300, gdpPerCapita: 1470, inflation: 23.4, unemployment: 5.5, lifeExpectancy: 66.1, co2PerCapita: 0.9 },
  { code: 'NGA', name: 'Nigeria', region: 'Africa', population: 233, pop2015: 184, gdp: 188, gdp2015: 493, gdp2020: 432, gdpPerCapita: 807, inflation: 33.2, unemployment: 4.3, lifeExpectancy: 52.7, co2PerCapita: 0.6 },
  { code: 'BRA', name: 'Brazil', region: 'Americas', population: 216, pop2015: 204, gdp: 2171, gdp2015: 1802, gdp2020: 1475, gdpPerCapita: 10040, inflation: 4.4, unemployment: 6.6, lifeExpectancy: 76.3, co2PerCapita: 2.4 },
  { code: 'BGD', name: 'Bangladesh', region: 'Asia', population: 173, pop2015: 156, gdp: 451, gdp2015: 196, gdp2020: 373, gdpPerCapita: 2620, inflation: 10.3, unemployment: 4.5, lifeExpectancy: 74.6, co2PerCapita: 0.6 },
  { code: 'RUS', name: 'Russia', region: 'Europe', population: 144, pop2015: 144, gdp: 2172, gdp2015: 1363, gdp2020: 1493, gdpPerCapita: 15080, inflation: 8.5, unemployment: 2.5, lifeExpectancy: 72.5, co2PerCapita: 11.5 },
  { code: 'MEX', name: 'Mexico', region: 'Americas', population: 131, pop2015: 121, gdp: 1848, gdp2015: 1172, gdp2020: 1092, gdpPerCapita: 14090, inflation: 4.7, unemployment: 2.8, lifeExpectancy: 75.4, co2PerCapita: 3.6 },
  { code: 'ETH', name: 'Ethiopia', region: 'Africa', population: 130, pop2015: 104, gdp: 214, gdp2015: 64, gdp2020: 107, gdpPerCapita: 1630, inflation: 20.8, unemployment: 3.9, lifeExpectancy: 68.4, co2PerCapita: 0.1 },
  { code: 'JPN', name: 'Japan', region: 'Asia', population: 124, pop2015: 127, gdp: 4026, gdp2015: 4395, gdp2020: 5037, gdpPerCapita: 32500, inflation: 2.7, unemployment: 2.5, lifeExpectancy: 84.0, co2PerCapita: 8.6 },
  { code: 'PHL', name: 'Philippines', region: 'Asia', population: 115, pop2015: 102, gdp: 462, gdp2015: 307, gdp2020: 361, gdpPerCapita: 3990, inflation: 3.2, unemployment: 3.8, lifeExpectancy: 72.5, co2PerCapita: 1.2 },
  { code: 'EGY', name: 'Egypt', region: 'Africa', population: 113, pop2015: 96, gdp: 380, gdp2015: 332, gdp2020: 365, gdpPerCapita: 3360, inflation: 33.5, unemployment: 7.3, lifeExpectancy: 71.7, co2PerCapita: 2.1 },
  { code: 'VNM', name: 'Vietnam', region: 'Asia', population: 101, pop2015: 92, gdp: 477, gdp2015: 233, gdp2020: 343, gdpPerCapita: 4720, inflation: 3.6, unemployment: 2.2, lifeExpectancy: 74.9, co2PerCapita: 2.8 },
  { code: 'COD', name: 'DR Congo', region: 'Africa', population: 106, pop2015: 79, gdp: 70, gdp2015: 38, gdp2020: 48, gdpPerCapita: 660, inflation: 20.2, unemployment: 4.5, lifeExpectancy: 62.5, co2PerCapita: 0.1 },
  { code: 'TUR', name: 'Turkey', region: 'Europe', population: 86, pop2015: 79, gdp: 1358, gdp2015: 864, gdp2020: 720, gdpPerCapita: 15700, inflation: 58.5, unemployment: 8.7, lifeExpectancy: 77.2, co2PerCapita: 4.9 },
  { code: 'IRN', name: 'Iran', region: 'Asia', population: 89, pop2015: 79, gdp: 436, gdp2015: 394, gdp2020: 239, gdpPerCapita: 4900, inflation: 34.5, unemployment: 7.7, lifeExpectancy: 76.9, co2PerCapita: 7.7 },
  { code: 'DEU', name: 'Germany', region: 'Europe', population: 84, pop2015: 81, gdp: 4659, gdp2015: 3357, gdp2020: 3889, gdpPerCapita: 55500, inflation: 2.5, unemployment: 3.4, lifeExpectancy: 80.9, co2PerCapita: 7.9 },
  { code: 'THA', name: 'Thailand', region: 'Asia', population: 72, pop2015: 69, gdp: 527, gdp2015: 401, gdp2020: 500, gdpPerCapita: 7330, inflation: 0.4, unemployment: 1.0, lifeExpectancy: 76.4, co2PerCapita: 3.9 },
  { code: 'GBR', name: 'United Kingdom', region: 'Europe', population: 69, pop2015: 65, gdp: 3644, gdp2015: 2927, gdp2020: 2702, gdpPerCapita: 52400, inflation: 2.5, unemployment: 4.3, lifeExpectancy: 78.9, co2PerCapita: 5.2 },
  { code: 'FRA', name: 'France', region: 'Europe', population: 66, pop2015: 64, gdp: 3161, gdp2015: 2439, gdp2020: 2639, gdpPerCapita: 47900, inflation: 2.3, unemployment: 7.4, lifeExpectancy: 82.9, co2PerCapita: 4.6 },
  { code: 'TZA', name: 'Tanzania', region: 'Africa', population: 66, pop2015: 53, gdp: 83, gdp2015: 47, gdp2020: 66, gdpPerCapita: 1250, inflation: 3.5, unemployment: 2.4, lifeExpectancy: 66.8, co2PerCapita: 0.2 },
  { code: 'ZAF', name: 'South Africa', region: 'Africa', population: 64, pop2015: 55, gdp: 400, gdp2015: 318, gdp2020: 302, gdpPerCapita: 6260, inflation: 4.4, unemployment: 32.1, lifeExpectancy: 62.8, co2PerCapita: 7.3 },
];

export const REGIONS = ['All regions', 'Asia', 'Africa', 'Americas', 'Europe'];

export function byCode(code) {
  return COUNTRIES.find((c) => c.code === code);
}

export function indicatorMeta(key) {
  return INDICATORS.find((i) => i.key === key);
}

// World totals across the 24 countries in this atlas.
export function worldTotals() {
  const pop = COUNTRIES.reduce((s, c) => s + c.population, 0);
  const gdp = COUNTRIES.reduce((s, c) => s + c.gdp, 0);
  return { population: pop, gdp, countries: COUNTRIES.length };
}
