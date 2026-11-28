import styles from "./ProfileHeader.module.css";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

async function logout() {
  "use server";

  const cookieObj = await cookies();
  cookieObj.delete("token");
  redirect("/");
};



export default function ProfileHeader({showTitle}) {
    return (
      <header className={styles.header}>
        
      <img className={styles.logo} src="/images/logo-icon.png" />
      {showTitle && <h2 className={styles.title}>Picture The Move</h2>}

      <nav className={styles.nav}>
      <form action={logout}>
      <button type="submit">Log Out</button>
      </form>
      </nav>

      </header>
    );
};