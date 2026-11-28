import styles from "./page.module.css";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import pool from "@/lib/db";
import { redirect } from "next/navigation";

export default async function Profile() {

  const cookieObj = await cookies();
  const tokenFromCookie = cookieObj.get("token");
  if (!tokenFromCookie) redirect("/login");
  
  let decoded;
  try {decoded = jwt.verify(tokenFromCookie.value, process.env.JWT_SECRET);}
  catch {redirect("/login")};
  
  const result = await pool.query("SELECT id, name, email FROM users WHERE id = $1",
  [decoded.userId]);
  const user = result.rows[0];

  return (
    <h1>Profile</h1>
  );
}