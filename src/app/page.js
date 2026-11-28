import styles from "./page.module.css";
import Header from "@/components/Header";



export default function Home() {
  return (
    <>
    <Header />

    <main className={styles.main}>
      <section className={styles.hero}>
      <div>
      <h1>Picture The Move</h1>
      <p>Explore the costs, benefits, and tradeoffs of your next move.</p>
      </div>
      <img className={styles.map} src="/images/map.png" />
      </section>
      <img className={styles.landscape} src="/images/landscape.png" />
    </main>

    </>
  );
}
