import styles from "./page.module.css";
import savedStyles from "@/components/SavedCities.module.css";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import pool from "@/lib/db";
import { redirect } from "next/navigation";
import ProfileHeader from "@/components/ProfileHeader";
import LifeSnapshot from "@/components/LifeSnapshot";
import Link from "next/link";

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
  if (!user) redirect("/login");

  const answersResult = await pool.query(
  "SELECT user_answers FROM user_answers WHERE user_id = $1",
  [user.id]
  );
  const isCompleted = answersResult.rows.length > 0;

  return (
    <>
    <ProfileHeader showTitle />

    <main className={styles.main}>
    <section className={styles.hero}>
    <h1>My Profile</h1>
    <div className={styles.underline}></div>
    </section>

     <section className={styles.welcome}>
     <img className={styles.profilePic} src="/images/profile-pic-placeholder.png" alt="Profile picture" />
     <div>
      <h2>Welcome back, {user.name}!</h2>
      <p>Manage your Life Snapshot, find new cities, and keep track of the places you're considering.</p>
     </div>
     </section>

     <div className={styles.dashboard}>

     <LifeSnapshot isCompleted={isCompleted} />

     <section className={styles.findCities}>
     <h2>Find New Cities</h2>
     <p>
     Explore new cities and discover what they have to offer.
     </p>
     <Link href="/search" className={styles.searchButton}>
     Search Cities
     </Link>
     </section>

     <section className={styles.savedCities}>
     <h2>Saved Cities</h2>
     <button type="button" className={savedStyles.viewButton}>
        View
     </button>
     </section>
     </div>

     <img
      className={styles.landscape}
      src="/images/landscape.png"
      alt="Mountain landscape"
    />

    </main>
    </>
    
  );
}