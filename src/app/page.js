import styles from "./page.module.css";
import Header from "@/components/Header";



export default function Home() {
  return (
    <>
    <Header />

    <main className={styles.main}>
      <section className={styles.hero}>
      <div>
      <h1>Picture The Move!</h1>
      <h2>See where your life could take you.</h2>
      <p>Build your Life Snapshot, discover cities that match your needs, compare the details to make your next move with confidence!</p>
      </div>
      <img className={styles.map} src="/images/map.png" />
      </section>
      <img className={styles.landscape} src="/images/landscape.png" />
    </main>

    </>
  );
}
