import Link from 'next/link';
import { TA14_PUBLIC_CORPUS } from '../corpus-merged';
import { INSTITUTIONAL_ORCID, reconcilePublications } from '../publication-continuity';
import { PUBLICATION_SNAPSHOTS, PUBLICATION_ADMISSIONS } from '../publication-snapshots';

const panel = { border: '1px solid #28556f', borderRadius: 16, padding: 22, background: '#091b2a' };
export default function PublicationsPage() {
  const report = reconcilePublications(TA14_PUBLIC_CORPUS, PUBLICATION_SNAPSHOTS, PUBLICATION_ADMISSIONS);
  return <main style={{ minHeight: '100vh', background: '#06111d', color: '#eef5ff', padding: '32px 24px 80px' }}>
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <nav style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
        <Link href="/foundation/public-corpus">← Public corpus</Link>
        <Link href="/foundation/public-corpus/integrity">Internal integrity</Link>
        <a href={'https://orcid.org/' + INSTITUTIONAL_ORCID}>Institutional author ORCID</a>
      </nav>
      <h1 style={{ fontSize: 'clamp(36px,6vw,70px)', lineHeight: 1.05 }}>Publication Continuity Registry</h1>
      <p style={{ fontSize: 18, maxWidth: 900, lineHeight: 1.65 }}>Exact DOI reconciliation across the existing TA-14 public corpus, Zenodo and ORCID. Internal registration is not external verification. One DOI may appear in multiple legitimate corpus views.</p>
      <section style={{ ...panel, margin: '24px 0', borderColor: report.state === 'HOLD' ? '#a77d31' : '#277a61' }}>
        <strong style={{ color: report.state === 'HOLD' ? '#ffd27d' : '#76f4bc' }}>{report.state}</strong>
        <h2>{report.entries.length} unique registered Zenodo DOI identities</h2>
        <p>{report.unresolvedRecords.length} Zenodo-category records lack an explicit DOI. {TA14_PUBLIC_CORPUS.length} total corpus records remain available. External completeness is not established beyond independently reviewed, fixed evidence scopes. Observed matches are not clearance of unresolved conflicts.</p>
      </section>
      <h2>External evidence</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16 }}>
        {report.sources.map(source => <article key={source.source} style={panel}>
          <h3>{source.source} · {source.state}</h3>
          <p>Captured: {source.capturedAt ?? 'Not established'}</p>
          <p>Scope: {source.scope ?? 'No preserved snapshot'}</p>
          <p>Observed exact DOI matches: {source.capturedAt ? source.matched.size : 'Unknown'}</p>
          <p>External DOI identities absent from registry: {source.missing ?? 'Unknown'}</p>
        </article>)}
      </div>
      <h2 style={{ marginTop: 36 }}>Unresolved obligations</h2>
      {report.findings.length ? <ul style={{ lineHeight: 1.7 }}>{report.findings.map((finding, index) => <li key={index}><strong>{finding.source} · {finding.code}</strong>{finding.doi ? ' · ' + finding.doi : ''}: {finding.detail}</li>)}</ul> : <p>No open findings within the captured scopes.</p>}
      <h2 style={{ marginTop: 36 }}>Zenodo records awaiting DOI identification</h2>
      <ul style={{ lineHeight: 1.7 }}>{report.unresolvedRecords.map(record => <li key={record.id}><Link href={'/foundation/public-corpus/' + record.id}>{record.title}</Link>{record.href && <> · <a href={record.href}>Registered source link</a></>}</li>)}</ul>
      <h2 style={{ marginTop: 36 }}>Registered DOI identities</h2>
      <div style={{ display: 'grid', gap: 12 }}>
        {report.entries.map(entry => {
          const zenodo = report.sources.find(source => source.source === 'Zenodo')?.matched.get(entry.doi);
          const orcid = report.sources.find(source => source.source === 'ORCID')?.matched.get(entry.doi);
          return <article key={entry.doi} style={{ ...panel, overflowWrap: 'anywhere' }}>
            <h3 style={{ marginTop: 0 }}>{entry.records[0].title}</h3>
            <a href={'https://doi.org/' + entry.doi}>{entry.doi}</a>
            <p>Reported version: {zenodo?.version ?? entry.metadata?.version ?? 'Unestablished'} · Concept DOI: {zenodo?.conceptDoi ?? entry.metadata?.conceptDoi ?? 'Unestablished'}</p>
            <p>Version DOI: {zenodo?.versionDoi ?? entry.metadata?.versionDoi ?? 'Unestablished'} · Predecessor: {zenodo?.predecessorDoi ?? entry.metadata?.predecessorDoi ?? 'Unestablished'}</p>
            <p>Zenodo: {zenodo ? 'Observed DOI match' : 'Unverified'} · ORCID: {orcid ? 'Observed DOI match' : 'Unverified'}</p>
            {zenodo && <p><a href={zenodo.sourceRecordUrl}>Zenodo evidence</a></p>}
            {orcid && <p><a href={orcid.sourceRecordUrl}>ORCID evidence</a></p>}
            <ul>{entry.records.map(record => <li key={record.id}><Link href={'/foundation/public-corpus/' + record.id}>{record.category}: {record.title}</Link></li>)}</ul>
          </article>;
        })}
      </div>
    </div>
  </main>;
}
