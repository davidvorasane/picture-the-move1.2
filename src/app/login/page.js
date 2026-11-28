import Header from "@/components/Header";
import styles from "./page.module.css";
import bcrypt from "bcryptjs";
import pool from "@/lib/db";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

async function login(formData) {
  "use server";

  const email = formData.get("email");
  const password = formData.get("password");

  const result = await pool.query("SELECT id, password_hash FROM users WHERE email = $1",
  [email]);

  const user = result.rows[0];
  if (!user) return;

  const passwordMatch = await bcrypt.compare(password, user.password_hash);
  if (!passwordMatch) return;

  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
  const cookieObj = await cookies();
  
  cookieObj.set("token", token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 60 * 60,
  path: "/",
});

  redirect("/profile");
}

export default function Login() {
    return (
        <>
        
        <Header showTitle />

        <main className={styles.login}>
            <form className={styles.form} action={login}>
            
            <h2 className={styles.title}>Already have and account?</h2>
            
            <label>Email:</label>
            <input className={styles.input} type="email" name="email" required />

            <label>Password:</label>
            <input className={styles.input} type="password" name="password" required />

            <button className={styles.button} type="submit">Log In</button>
            
            </form>
        
        <img className={styles.map} src="/images/map.png" />
        </main>

        <img className={styles.landscape} src="/images/landscape.png" />
        
        </>
    )
}