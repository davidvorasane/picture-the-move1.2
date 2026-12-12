import "./load-env.mjs";

import { fetchCensusData } from "./census-fetch.mjs";
import { filterSupportedCities } from "./census-filter.mjs";
import { buildCityMetrics } from "./census-metrics.mjs";
import { saveSupportedCities, closeDatabase } from "./census-database.mjs";
import {ACS_URL,PROFILE_URL,PROFILE_VARIABLES,ACS_VARIABLES} from "./census-config.mjs";

async function main() {

  // Fetch North Carolina Profile data and ACS data.
  const profileData = await fetchCensusData(PROFILE_URL, PROFILE_VARIABLES);
  const acsData = await fetchCensusData(ACS_URL, ACS_VARIABLES);

  // Merge the Detailed Tables data into the Profile data.
  for (const [placeFips, row] of acsData) {
    const profileRow = profileData.get(placeFips);

    if (profileRow) {
      Object.assign(profileRow, row);
    }
  };

  // Filter cities with a population of at least 100,000.
  const supportedCities = filterSupportedCities(profileData);

  for (const city of supportedCities) {
    const row = profileData.get(city.placeFips);
    city.cityMetrics = buildCityMetrics(row);
  };  
  await saveSupportedCities(supportedCities);
};

main().catch(error => {console.error("Census import failed:", error)})
  .finally(() => closeDatabase());
