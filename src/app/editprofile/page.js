import styles from "./page.module.css";
import ProfileHeader from "@/components/ProfileHeader";
import Wizard from "@/components/Wizard";
import Link from "next/link";

export default function EditProfile() {
  return (
    <>
      <ProfileHeader showTitle />

      <main className={styles.main}>
      <div className={styles.backContainer}>
      <Link href="/profile" className={styles.backButton}>
        Back to Profile
      </Link>
      </div>
        <section className={styles.hero}>
          <h1>Edit Life Snapshot</h1>
          <div className={styles.underline}></div>
          <p>
            Tell us about yourself, your lifestyle, and what matters most
            in your next city.
          </p>
        </section>

        <Wizard />

        <img
          className={styles.landscape}
          src="/images/landscape.png"
          alt="Mountain landscape"
        />
      </main>
    </>
  );
}