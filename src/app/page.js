import styles from "./page.module.css";



export default function Home() {
  return (
    <>
    <header className={styles.header}>
      <img className={styles.logo} src="/images/logo-icon.png" />

      <nav className={styles.nav}>
        <a href="/login">Log In</a>
        <a href="/sign-up">Sign Up</a>
      </nav>
    </header>

    <main>
      <h1>Picture The Move</h1>
    </main>

    </>
  );
}
