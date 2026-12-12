import { API_KEY, STATE_FIPS } from "./census-config.mjs";

export async function fetchCensusData(baseUrl, variables) {

  const places = new Map();
  const url = new URL(baseUrl);
  url.searchParams.set("get", ["NAME", ...variables].join(","));
  url.searchParams.set("for", "place:*");
  url.searchParams.set("in", `state:${STATE_FIPS}`);

  if (API_KEY) {url.searchParams.set("key", API_KEY);}
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Census API error: ${response.status} ${await response.text()}`);
  };

  const data = await response.json();
  const headers = data[0];

  for (const record of data.slice(1)) {
    const row = Object.fromEntries(headers.map((header, index) => 
      [header,record[index]]));

  const placeFips = row.place;
  places.set(placeFips, row);
};

  return places;
};