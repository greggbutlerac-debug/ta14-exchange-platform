import type { Metadata } from "next";
import Link from "next/link";
import { publications, publicationOrigin } from "./publications";
import styles from "./publication.module.css";

const description = "Original dated institutional editorials from TA-14 Authority Governance Institution on AuthorityGate, ComputationGate, AtmosphereGate and Fully Governed Autonomy.";
export const metadata: Metadata = {
  title: "Institutional Publications",
  description,
  alternates: { canonical: publicationOrigin + "/publications" },
  openGraph: { title: "TA-14 Institutional Publications", description, url: publicationOrigin + "/publications", type: "website", images: [publications[0].image] },
  twitter: { card: "summary_large_image", title: "TA-14 Institutional Publications", description, images: [publications[0].image] }
};

export default function PublicationsPage() {
  return <main className={styles.shell}>
    <nav className={styles.nav} aria-label="Institutional navigation">
      <Link href="/">TA-14 Exchange</Link><Link href="/foundation/public-corpus">Scientific & technical corpus</Link><Link href="/showrooms">Research showrooms</Link>
    </nav>
    <header className={styles.intro}>
      <p className={styles.kicker}>TA-14 Authority Governance Institution</p>
      <h1>Institutional publications</h1>
      <p>Original editorials and architectural perspectives on independent execution governance, computation, environmental integrity and the future of fully governed infrastructure.</p>
    </header>
    <section className={styles.grid} aria-label="Publications">
      {publications.map((item) => <article key={item.slug} className={styles.card}>
        <Link href={"/publications/" + item.slug} className={styles.imageLink} aria-label={"Read " + item.title}>
          <img src={item.image} alt={item.imageAlt} width={1248} height={832} />
        </Link>
        <div className={styles.cardBody}>
          <p className={styles.kicker}><time dateTime={item.date}>{item.dateLabel}</time> · Institutional editorial</p>
          <h2><Link href={"/publications/" + item.slug}>{item.title}</Link></h2>
          <p>{item.subtitle}</p>
          <p className={styles.byline}>{item.author}</p>
          <Link className={styles.action} href={"/publications/" + item.slug}>Read publication →</Link>
        </div>
      </article>)}
    </section>
    <footer className={styles.footer}>
      <p>Editorial perspectives are distinct from technical examination records and certification claims.</p>
      <Link href="/foundation/public-corpus">Explore the public research corpus →</Link>
    </footer>
  </main>;
}
