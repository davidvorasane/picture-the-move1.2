
import styles from "./page.module.css";
import ProfileHeader from "@/components/ProfileHeader";
import Link from "next/link";

export default async function Results({searchParams}) {
  const { city: cityId } = await searchParams;
  return (
    <>
      <ProfileHeader showTitle />

      <main className={styles.main}>
        <div className={styles.backContainer}>
          <Link href={`/overview?city=${cityId}`} className={styles.backButton}>
            Back to Overview
          </Link>
        </div>

        <section className={styles.hero}>
          <h1>My Results</h1>
          <div className={styles.underline}></div>
          <p>
            Discover how well your selected city fits your household,
            finances, commute, and lifestyle goals.
          </p>
        </section>

        <section className={styles.results}>
          <article className={styles.resultCard}>
            <h2>Housing & Family</h2>
            <p>
              Is this city a good fit for my housing needs and family?
            </p>
          </article>

          <article className={styles.resultCard}>
            <h2>Income & Career</h2>
            <p>
              Is this city a good fit for my income and career goals?
            </p>
          </article>

          <article className={styles.resultCard}>
            <h2>Transportation & Commute</h2>
            <p>
              How difficult would commuting be in this city?
            </p>
          </article>

          <article className={styles.resultCard}>
            <h2>Lifestyle & Moving Goals</h2>
            <p>
              Can this city meet my lifestyle preferences and moving goals?
            </p>
          </article>
        </section>

        <img
          className={styles.landscape}
          src="/images/landscape.png"
          alt="Mountain landscape"
        />
      </main>
    </>
  );
}
