
import pool from "@/lib/db";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export async function POST(request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token");

    if (!token) {
      return Response.json(
        { error: "Not authenticated" },
        { status: 401 }
      );
    }

    let decoded;

    try {
      decoded = jwt.verify(token.value, process.env.JWT_SECRET);
    } catch {
      return Response.json(
        { error: "Invalid or expired session" },
        { status: 401 }
      );
    }

    const { userAnswers } = await request.json();

    if (!userAnswers || typeof userAnswers !== "object" || Array.isArray(userAnswers)) {
      return Response.json(
        { error: "Invalid user answers" },
        { status: 400 }
      );
    }

    await pool.query(
      `INSERT INTO user_answers (user_id, user_answers)
       VALUES ($1, $2)
       ON CONFLICT (user_id)
       DO UPDATE SET user_answers = EXCLUDED.user_answers`,
      [decoded.userId, JSON.stringify(userAnswers)]
    );

    return Response.json(
      { message: "Life Snapshot saved successfully" },
      { status: 200 }
    );

  } catch (error) {
    console.error("Failed to save user answers:", error);

    return Response.json(
      { error: "Failed to save user answers" },
      { status: 500 }
    );
  }
}
