import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { publications, publicationOrigin } from "../publications";
import styles from "../publication.module.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return publications.map(({ slug }) => ({ slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = publications.find((p) => p.slug === slug);
  if (!item) return {};
  const url = publicationOrigin + "/publications/" + item.slug;
  return {
    title: item.title + " | AuthorityGate, ComputationGate & AtmosphereGate",
    description: item.description,
    authors: [{ name: item.author }],
    keywords: [...item.topics],
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: item.title, description: item.description, publishedTime: item.date, authors: [item.author], images: [{ url: item.image, alt: item.imageAlt }] },
    twitter: { card: "summary_large_image", title: item.title, description: item.description, images: [item.image] }
  };
}

export default async function PublicationPage({ params }: Props) {
  const { slug } = await params;
  const item = publications.find((p) => p.slug === slug);
  if (!item) notFound();
  const url = publicationOrigin + "/publications/" + item.slug;
  const structuredData = {
    "@context": "https://schema.org", "@type": "Article", headline: item.title,
    description: item.description, datePublished: item.date,
    author: { "@type": "Person", name: item.author },
    publisher: { "@type": "Organization", name: "TA-14 Authority Governance Institution", url: publicationOrigin },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: [publicationOrigin + item.image], keywords: item.topics.join(", ")
  };
  return <main className={styles.shell}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <nav className={styles.nav} aria-label="Publication navigation">
      <Link href="/publications">← All publications</Link><Link href="/">TA-14 Exchange</Link><Link href="/foundation/public-corpus">Research corpus</Link>
    </nav>
    <article className={styles.article}>
      <header>
        <p className={styles.kicker}>Institutional editorial · <time dateTime={item.date}>{item.dateLabel}</time></p>
        <h1>{item.title}</h1>
        <p className={styles.subtitle}>{item.subtitle}</p>
        <p className={styles.byline}><strong>{item.author}</strong><br />{item.authorRole}</p>
      </header>
      <figure className={styles.hero}><img src={item.image} alt={item.imageAlt} width={1248} height={832} /><figcaption>Conceptual illustration from the Fully Governed Critical Infrastructure research showroom; not a physical deployment.</figcaption></figure>
      <div className={styles.prose}>
        {item.opening.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {item.sections.map((section, i) => <section key={section.heading} aria-labelledby={"section-" + i}>
          <h2 id={"section-" + i}>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {"href" in section && <p><Link href={section.href}>{section.linkLabel} →</Link></p>}
        </section>)}
        <section><h2>Continue reading</h2><ul>
          {item.companionPublications.map((entry) => <li key={entry.url}><a href={entry.url}>{entry.label}</a></li>)}
          <li><Link href="/environmental-integrity-governance">Environmental Integrity Governance</Link></li>
          <li><Link href="/foundation/public-corpus">TA-14 scientific and technical corpus</Link></li>
          <li><Link href="/showrooms">Technical showroom library</Link></li>
        </ul></section>
      </div>
    </article>
    <footer className={styles.footer}><p>© 2027 Greggory Don Butler · TA-14 Authority Governance Institution</p><Link href="/publications">All institutional publications</Link></footer>
  </main>;
}
