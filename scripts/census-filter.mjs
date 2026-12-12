import {STATE_NAME,STATE_FIPS,MINIMUM_POPULATION} from "./census-config.mjs";

export function filterSupportedCities(places) {
  const supportedCities = [];
  for (const [placeFips, row] of places) {
    const population = Number(row.DP05_0001E);

    if (!Number.isFinite(population) || population < 0) {
      continue;
    }

    if (population < MINIMUM_POPULATION) {
      continue;
    }

    const citySuffix = ` city, ${STATE_NAME}`;
    const townSuffix = ` town, ${STATE_NAME}`;

    let cityName;

    if (row.NAME.endsWith(citySuffix)) {
      cityName = row.NAME.slice(0, -citySuffix.length);
    } else if (row.NAME.endsWith(townSuffix)) {
      cityName = row.NAME.slice(0, -townSuffix.length);
    } else {
      continue;
    }

    supportedCities.push({
      cityName,
      stateFips: STATE_FIPS,
      placeFips,
      population
    });
  }

  return supportedCities;
}