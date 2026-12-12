
import pool from "../../../../lib/db.js";

export async function GET(request, { params }) {
  try {
    const { cityId } = await params;
    console.log("Received cityId:", cityId);

    const result = await pool.query(
      `SELECT
        c.city_id,
        c.city_name,
        c.state_fips,
        c.place_fips,
        s.state_name,
        s.state_code,
        c.city_metrics
      FROM supported_cities c
      JOIN supported_states s
        ON c.state_fips = s.state_fips
      WHERE c.city_id = $1
      AND c.is_supported = true`,
      [cityId]
    );

    if (result.rows.length === 0) {
      return Response.json(
        { error: "City not found" },
        { status: 404 }
      );
    }

    return Response.json(result.rows[0]);

  } catch (error) {
    console.error("Failed to fetch city:", error);

    return Response.json(
      { error: "Failed to fetch city information" },
      { status: 500 }
    );
  }
}
