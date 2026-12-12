import "./load-env.mjs";

import pg from "pg";

const { Pool } = pg;
const pool = new Pool({connectionString: process.env.DATABASE_URL});

export async function saveSupportedCities(supportedCities) {
  for (const city of supportedCities) {
    await pool.query(
      `INSERT INTO supported_cities (
        city_name,
        state_fips,
        place_fips,
        city_metrics,
        is_supported
      )
      VALUES ($1, $2, $3, $4::jsonb, $5)
      ON CONFLICT (state_fips, place_fips)
      DO UPDATE SET
        city_name = EXCLUDED.city_name,
        city_metrics = EXCLUDED.city_metrics,
        is_supported = EXCLUDED.is_supported`,
      [
        city.cityName,
        city.stateFips,
        city.placeFips,
        JSON.stringify(city.cityMetrics),
        true
      ]
    );
  }
};

export async function closeDatabase() {
  await pool.end();
}