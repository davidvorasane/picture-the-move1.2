import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import jwt from "jsonwebtoken";
import pool from "@/lib/db";
import Wizard from "@/components/Wizard";

export default async function LifeSnapshotPage() {
  
  const cookieObj = await cookies();
  const tokenCookie = cookieObj.get("token");
  if (!tokenCookie) redirect("/login");

  let decoded;
  try {decoded = jwt.verify(tokenCookie.value,process.env.JWT_SECRET);
  } catch {redirect("/login");}

  const result = await pool.query("SELECT id FROM users WHERE id = $1",
  [decoded.userId]);
  const user = result.rows[0];
  if (!user) redirect("/login");

  return (
    <main>
      <Wizard />
    </main>
  );
}