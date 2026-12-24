import Link from "next/link";
import styles from "./institution.module.css";

type Door = {
  title: string;
  description: string;
  image: string;
  href: string;
};

export default function InstitutionRoom({
  title, description, image, doors, back = "/"
}: {
  title: string;
  description: string;
  image: string;
  doors: Door[];
  back?: string;
}) {
  return (
    <main className={styles.room}
      style={{backgroundImage: `url("${image}")`}}>
      <nav className={styles.navigation}>
        <Link href={back}>Back</Link>
        <Link href="/showrooms">Showroom Library</Link>
        <Link href="/connect">Contact</Link>
      </nav>
      <section className={styles.content}>
        <header className={styles.heading}>
          <span>TA-14 AUTHORITY GOVERNANCE INSTITUTION</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </header>
        <div className={styles.doors}>
          {doors.map(door => (
            <Link key={door.href}
              href={door.href}
              className={styles.door}
              style={{backgroundImage: `url("${door.image}")`}}>
              <div className={styles.caption}>
                <h2>{door.title}</h2>
                <p>{door.description}</p>
                <span>Explore &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
