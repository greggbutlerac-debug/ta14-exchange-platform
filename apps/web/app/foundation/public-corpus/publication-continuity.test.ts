import assert from 'node:assert/strict';
import { test } from 'vitest';
import type { CorpusRecord } from './corpus';
import { TA14_PUBLIC_CORPUS } from './corpus-merged';
import { INSTITUTIONAL_ORCID, buildPublicationRegistry, normalizeDoi, reconcilePublications, snapshotDigest, type InventorySnapshot } from './publication-continuity';
const r: CorpusRecord = { id: 'deposit', category: 'ZENODO', title: 'Test', year: 2026, status: 'PUBLIC_RECORD', identifier: '10.5281/zenodo.123' };
const alias: CorpusRecord = { ...r, id: 'protocol', category: 'STANDARD' };
const coverage: InventorySnapshot['coverage'] = {
  policy: 'TA14_ORCID_ALL_VERSIONS_V1', authorOrcid: INSTITUTIONAL_ORCID, sourceTotal: 1,
  pages: [{ offset: 0, sourceCount: 1, projectedCount: 1, rawSha256: 'a'.repeat(64), archivePath: 'fixture/page.json' }],
};
const snapshot: InventorySnapshot = { source: 'Zenodo', sourceUrl: 'https://zenodo.org/api/records?q=creators.orcid:' + INSTITUTIONAL_ORCID + '&all_versions=true', capturedAt: '2026-12-15T00:00:00Z', scope: 'Fixture only', coverage, complete: true, records: [{ doi: r.identifier!, title: r.title, sourceRecordUrl: 'https://zenodo.org/records/123', versionDoi: r.identifier!, orcid: INSTITUTIONAL_ORCID }] };
const orcidSnapshot: InventorySnapshot = { ...snapshot, source: 'ORCID', sourceUrl: 'https://pub.orcid.org/v3.0/' + INSTITUTIONAL_ORCID + '/works', records: [{ ...snapshot.records[0], sourceRecordUrl: 'https://orcid.org/' + INSTITUTIONAL_ORCID + '/work/123' }] };
const admission = (s: InventorySnapshot) => ({ snapshotSha256: snapshotDigest(s), reviewer: 'Synthetic test reviewer', reviewedAt: '2026-12-15T01:00:00Z', evidenceRef: 'fixture-only' });
const reconcile = (records: readonly CorpusRecord[], snapshots: readonly InventorySnapshot[]) =>
  reconcilePublications(records, snapshots, snapshots.map(admission));
test('normalization accepts DOI forms, rejects arbitrary strings', () => {
  assert.equal(normalizeDoi(' DOI: 10.5281/ZENODO.123 '), r.identifier);
  assert.equal(normalizeDoi('https://doi.org/10.5281/ZENODO.123'), r.identifier);
  assert.equal(normalizeDoi('not a DOI'), undefined);
});
test('same DOI across categories is not a duplicate; repeated category is', () => {
  const reg = buildPublicationRegistry([r, alias]);
  assert.equal(reg.entries.length, 1);
  assert.equal(reg.entries[0].records.length, 2);
  assert.equal(reg.findings.length, 0);
  assert.ok(buildPublicationRegistry([r, { ...r, id: 'dup' }]).findings.some(f => f.code === 'DUPLICATE_VIEW'));
});
test('absent external evidence is HOLD with unknown counts', () => {
  const report = reconcile([r], []);
  assert.equal(report.state, 'HOLD');
  assert.equal(report.sources[0].missing, undefined);
  assert.equal(report.findings.filter(f => f.code === 'SOURCE_UNAVAILABLE').length, 2);
});
test('complete exact DOI evidence can match within scope', () => {
  assert.equal(reconcile([r], [snapshot, orcidSnapshot]).state, 'MATCHED_WITHIN_SCOPE');
});
test('partial or conflicting evidence does not clear HOLD', () => {
  assert.equal(reconcile([r], [{ ...snapshot, complete: false }, orcidSnapshot]).state, 'HOLD');
  const report = reconcile([r], [snapshot, { ...orcidSnapshot, records: [{ ...orcidSnapshot.records[0], orcid: 'wrong' }] }]);
  assert.ok(report.findings.some(f => f.code === 'INVALID_EVIDENCE'));
});
test('missing external records and historical registered identities are flagged', () => {
  const report = reconcile([r], [{ ...snapshot, records: [{ ...snapshot.records[0], doi: '10.5281/zenodo.456', versionDoi: '10.5281/zenodo.456', sourceRecordUrl: 'https://zenodo.org/records/456' }] }]);
  assert.ok(report.findings.some(f => f.code === 'EXTERNAL_NOT_REGISTERED'));
  assert.ok(report.findings.some(f => f.code === 'REGISTERED_NOT_IN_SNAPSHOT'));
  assert.equal(report.entries[0].records[0].id, 'deposit');
});
test('partial inventory cannot imply registered record absence', () => {
  const report = reconcile([r], [{ ...snapshot, complete: false, records: [] }]);
  assert.ok(!report.findings.some(f => f.code === 'REGISTERED_NOT_IN_SNAPSHOT'));
});
test('self predecessor is unresolved', () => {
  assert.ok(buildPublicationRegistry([{ ...r, publication: { predecessorDoi: r.identifier } }]).findings.some(f => f.code === 'PREDECESSOR_UNRESOLVED'));
});
test('actual merged corpus unchanged by reconciliation', () => {
  const before = JSON.stringify(TA14_PUBLIC_CORPUS);
  const report = reconcile(TA14_PUBLIC_CORPUS, []);
  assert.equal(report.state, 'HOLD');
  assert.equal(JSON.stringify(TA14_PUBLIC_CORPUS), before);
  assert.ok(report.entries.length > 0);
  console.log('Corpus records:', TA14_PUBLIC_CORPUS.length, 'Unique Zenodo DOI identities:', report.entries.length);
});
test('invalid source provenance cannot produce matches', () => {
  const report = reconcile([r], [{ ...snapshot, sourceUrl: 'https://example.com/untrusted' }, orcidSnapshot]);
  assert.equal(report.sources[0].matched.size, 0);
  assert.equal(report.state, 'HOLD');
});
test('URL-only records are held visibly, not assigned an inferred DOI', () => {
  const record = { ...r, identifier: undefined, href: 'https://zenodo.org/records/123' };
  const report = reconcile([record], [snapshot]);
  assert.equal(report.unresolvedRecords.length, 1);
  assert.equal(report.entries.length, 0);
  assert.equal(report.state, 'HOLD');
});
test('version/concept identity conflict is held', () => {
  const report = reconcile([r], [{ ...snapshot, records: [{ ...snapshot.records[0], conceptDoi: r.identifier }] }, orcidSnapshot]);
  assert.ok(report.findings.some(f => f.code === 'CONCEPT_VERSION_COLLISION'));
  assert.equal(report.state, 'HOLD');
});

test('PCR-F001: circular predecessor graph is HOLD; acyclic chain is not cyclic', () => {
  const second = { ...r, id: 'second', identifier: '10.5281/zenodo.456' };
  const first = { ...r, publication: { predecessorDoi: second.identifier } };
  assert.ok(!buildPublicationRegistry([first, second]).findings.some(f => f.code === 'LINEAGE_CYCLE'));
  const cyclic = { ...second, publication: { predecessorDoi: r.identifier } };
  assert.ok(buildPublicationRegistry([first, cyclic]).findings.some(f => f.code === 'LINEAGE_CYCLE'));
  assert.equal(reconcile([first, cyclic], []).state, 'HOLD');
});
test('PCR-F002: a complete but unadmitted snapshot cannot produce matches', () => {
  const report = reconcilePublications([r], [snapshot, orcidSnapshot]);
  assert.equal(report.state, 'HOLD');
  assert.equal(report.sources[0].matched.size, 0);
  assert.equal(report.sources[0].observed, undefined);
  assert.ok(report.findings.some(f => f.code === 'EVIDENCE_NOT_ADMITTED'));
});
test('PCR-F002: tampering invalidates independent admission', () => {
  const changed = { ...snapshot, records: [{ ...snapshot.records[0], version: 'tampered' }] };
  const report = reconcilePublications([r], [changed, orcidSnapshot], [admission(snapshot), admission(orcidSnapshot)]);
  assert.equal(report.sources[0].matched.size, 0);
  assert.equal(report.state, 'HOLD');
});
test('PCR-F002: source URL must identify the exact record', () => {
  const report = reconcile([r], [{ ...snapshot, records: [{ ...snapshot.records[0], sourceRecordUrl: 'https://zenodo.org/records/456' }] }]);
  assert.ok(report.findings.some(f => f.code === 'INVALID_EVIDENCE'));
  assert.equal(report.sources[0].matched.size, 0);
});
test('PCR-F003: conflicting independent concept DOI and versions are HOLD', () => {
  const z = { ...snapshot, records: [{ ...snapshot.records[0], conceptDoi: '10.5281/zenodo.100', version: '1' }] };
  const o = { ...orcidSnapshot, records: [{ ...orcidSnapshot.records[0], conceptDoi: '10.5281/zenodo.200', version: '2' }] };
  const report = reconcile([r], [z, o]);
  assert.equal(report.state, 'HOLD');
  assert.equal(report.findings.filter(f => f.code === 'CROSS_SOURCE_CONFLICT').length, 2);
});
test('PCR-F004: incomplete page coverage cannot establish absence', () => {
  const second = { ...r, id: 'second', identifier: '10.5281/zenodo.456' };
  const incomplete = { ...snapshot, coverage: { ...coverage, sourceTotal: 2 } };
  const report = reconcile([r, second], [incomplete, orcidSnapshot]);
  assert.equal(report.state, 'HOLD');
  assert.ok(report.findings.some(f => f.source === 'Zenodo' && f.code === 'INVENTORY_INCOMPLETE'));
  assert.ok(!report.findings.some(f => f.source === 'Zenodo' && f.code === 'REGISTERED_NOT_IN_SNAPSHOT'));
});
test('PCR-F004: restricted query cannot claim full scope', () => {
  const restricted = { ...snapshot, sourceUrl: snapshot.sourceUrl + '&community=restricted' };
  const report = reconcile([r], [restricted, orcidSnapshot]);
  assert.equal(report.sources[0].matched.size, 0);
  assert.equal(report.state, 'HOLD');
});
test('PCR-F004: invalid projection and duplicate pages fail closed', () => {
  const invalid = { ...snapshot, records: [{ ...snapshot.records[0], doi: 'not-a-doi' }] };
  assert.ok(reconcile([r], [invalid]).findings.some(f => f.code === 'INVALID_EVIDENCE'));
  const duplicate = { ...snapshot, coverage: { ...coverage, sourceTotal: 2, pages: [coverage.pages[0], { ...coverage.pages[0], offset: 1, projectedCount: 0 }] } };
  assert.ok(reconcile([r], [duplicate]).findings.some(f => f.code === 'INVENTORY_INCOMPLETE'));
});

test('PCR-F001: cycle spanning admitted Zenodo and ORCID predecessor edges', () => {
  const second = { ...r, id: 'second', identifier: '10.5281/zenodo.456' };
  const bothCoverage = { ...coverage, sourceTotal: 2, pages: [{ ...coverage.pages[0], sourceCount: 2, projectedCount: 2 }] };
  const secondItem = { ...snapshot.records[0], doi: second.identifier, versionDoi: second.identifier, sourceRecordUrl: 'https://zenodo.org/records/456' };
  const z = { ...snapshot, coverage: bothCoverage, records: [{ ...snapshot.records[0], predecessorDoi: second.identifier }, secondItem] };
  const o = { ...orcidSnapshot, coverage: bothCoverage, records: [orcidSnapshot.records[0], { ...secondItem, sourceRecordUrl: 'https://orcid.org/' + INSTITUTIONAL_ORCID + '/work/456', predecessorDoi: r.identifier }] };
  const report = reconcile([r, second], [z, o]);
  assert.ok(report.findings.some(f => f.code === 'LINEAGE_CYCLE'));
  assert.equal(report.state, 'HOLD');
});
