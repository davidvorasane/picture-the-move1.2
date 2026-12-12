
import styles from "./page.module.css";
import ProfileHeader from "@/components/ProfileHeader";
import FindCities from "@/components/FindCities";

export default function Search() {
  return (
    <>
      <ProfileHeader showTitle />

      <main className={styles.main}>

        <section className={styles.hero}>
          <h1>Find Your Next City</h1>
          <div className={styles.underline}></div>
          <p>
            Choose a state and city to explore the details and picture your move.
          </p>
        </section>

        <FindCities />

        <p className={styles.comingSoon}>
          More cities and states are coming soon.
        </p>

        <img
          className={styles.landscape}
          src="/images/landscape.png"
          alt="Mountain landscape"
        />

      </main>
    </>
  );
}
