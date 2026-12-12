import styles from "./LifeSnapshot.module.css";

export default function LifeSnapshot() {
  return (
    <section className={styles.snapshot}>

      <div className={styles.snapshotHeader}>
        <div>
          <h2>Your Life Snapshot</h2>
          <p>A quick look at what matters most to you right now.</p>
        </div>

        <button type="button">Edit Life Snapshot</button>
      </div>

      <ul className={styles.snapshotList}>
        <li>Personal <span>Not completed</span></li>
        <li>Current City <span>Not completed</span></li>
        <li>Home & Family <span>Not completed</span></li>
        <li>Work & Income <span>Not completed</span></li>
        <li>Transportation & Commute <span>Not completed</span></li>
        <li>Lifestyle & Priorities <span>Not completed</span></li>
        <li>Moving Goals <span>Not completed</span></li>
      </ul>

    </section>
  );
}