
import styles from "./LifeSnapshot.module.css";
import Link from "next/link";

export default function LifeSnapshot({ isCompleted }) {
  const sections = [
    "Personal",
    "Current City",
    "Home & Family",
    "Work & Income",
    "Transportation & Commute",
    "Lifestyle & Priorities",
    "Moving Goals",
  ];

  return (
    <section className={styles.snapshot}>
      <div className={styles.snapshotHeader}>
        <div>
          <h2>Your Life Snapshot</h2>
          <p>A quick look at what matters most to you right now.</p>
        </div>

        <Link href="/editprofile" className={styles.editButton}>
          Edit Life Snapshot
        </Link>
      </div>

      <ul className={styles.snapshotList}>
        {sections.map((section) => (
          <li key={section}>
            {section}
            <span className={isCompleted ? styles.completed : ""}>
              {isCompleted ? "Completed" : "Not completed"}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
