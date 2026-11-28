import styles from "./Header.module.css";

export default function Header({showTitle}) {
    return (
      <header className={styles.header}>
      <img className={styles.logo} src="/images/logo-icon.png" />
      {showTitle && <h2 className={styles.title}>Picture The Move</h2>}

      <nav className={styles.nav}>
        <a href="/login">Log In</a>
        <a href="/signup">Sign Up</a>
      </nav>
    </header>
    );
};