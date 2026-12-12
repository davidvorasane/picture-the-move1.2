
import pool from "../../../lib/db.js";

export async function GET() {
  try {
    const result = await pool.query(
      `SELECT
        state_fips,
        state_code,
        state_name
      FROM supported_states
      WHERE is_supported = true
      ORDER BY state_name`
    );

    return Response.json(result.rows);

  } catch (error) {
    console.error("Failed to fetch supported states:", error);

    return Response.json(
      { error: "Failed to fetch supported states" },
      { status: 500 }
    );
  }
};
