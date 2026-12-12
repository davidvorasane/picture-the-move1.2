
import pool from "../../../lib/db.js";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const stateFips = searchParams.get("state");

    if (!stateFips) {
      return Response.json(
        { error: "State FIPS is required" },
        { status: 400 }
      );
    }

    const result = await pool.query(
      `SELECT
        city_id,
        city_name,
        place_fips
      FROM supported_cities
      WHERE state_fips = $1
      AND is_supported = true
      ORDER BY city_name`,
      [stateFips]
    );

    return Response.json(result.rows);

  } catch (error) {
    console.error("Failed to fetch supported cities:", error);

    return Response.json(
      { error: "Failed to fetch supported cities" },
      { status: 500 }
    );
  }
}
