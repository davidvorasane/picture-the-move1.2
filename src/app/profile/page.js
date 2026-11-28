import styles from "./page.module.css";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import pool from "@/lib/db";
import { redirect } from "next/navigation";
import ProfileHeader from "@/components/ProfileHeader";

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
    <>

    <ProfileHeader showTitle />

    <main>

    <section className={styles.hero}>
    <h1>My Profile</h1>
    </section>

     <section className={styles.welcome}>
     <img className={styles.profilePic} src="/images/profile-pic-placeholder.png" alt="Profile picture" />
     <div>
      <h2>Welcome back, {user.name}!</h2>
      <p>Manage your Life Snapshot, find new cities, and keep track of the places you're considering.</p>
     </div>
     </section>

     <div className={styles.dashboard}>

     <section className={styles.snapshot}>

     <div className={styles.snapshotHeader}>
     <div>
      <h2>Your Life Snapshot</h2>
      <p>A quick look at what matters most to you right now.</p>
     </div>

     <button type="button">Edit Life Snapshot</button>
     </div>

     <ul className={styles.snapshotList}>
     <li> Personal <span>Not completed</span></li>
     <li> Current City <span>Not completed</span></li>
     <li> Home & Family <span>Not completed</span></li>
     <li> Work & Income <span>Not completed</span></li>
     <li> Transportation & Commute <span>Not completed</span></li>
     <li> Lifestyle & Priorities <span>Not completed</span></li>
     <li> Moving Goals <span>Not completed</span></li>
     </ul>

     </section>

     <section className={styles.findCities}>
     <h2>Find New Cities</h2>
     </section>

     <section className={styles.savedCities}>
     <h2>Saved Cities</h2>
     </section>
     </div>

    </main>
    </>
    
  );
}