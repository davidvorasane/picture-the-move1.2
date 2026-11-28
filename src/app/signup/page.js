import Header from "@/components/Header";
import styles from "./page.module.css";
import bcrypt from "bcryptjs";
import pool from "@/lib/db";
import { redirect } from "next/navigation";

async function signup(formData) {
  "use server";

  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");

  const passwordHash = await bcrypt.hash(password, 10);

  await pool.query("INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3)",
  [name, email, passwordHash]);

  redirect("/profile");
}

export default function Signup() {
    return (
        <>

        <Header showTitle />

        <main className={styles.signup}>
            <form className={styles.form} action={signup}>
            
            <h2 className={styles.title}>Lets get started!</h2>

            <label>Name:</label>
            <input className={styles.input} type="text" name="name" required />
            
            <label>Email:</label>
            <input className={styles.input} type="email" name="email" required />

            <label>Password:</label>
            <input className={styles.input} type="password" name="password" required />

            <button className={styles.button} type="submit">Sign Up</button>
            
            </form>
        
        <img className={styles.map} src="/images/map.png" />
        
        </main>

        <img className={styles.landscape} src="/images/landscape.png" />


        </>
    )
}