import assert from 'node:assert/strict';
import { test } from 'vitest';
import type { CorpusRecord } from './corpus';
import { TA14_PUBLIC_CORPUS } from './corpus-merged';
import { INSTITUTIONAL_ORCID, buildPublicationRegistry, normalizeDoi, reconcilePublications, type InventorySnapshot } from './publication-continuity';
const r: CorpusRecord = { id: 'deposit', category: 'ZENODO', title: 'Test', year: 2026, status: 'PUBLIC_RECORD', identifier: '10.5281/zenodo.123' };
const alias: CorpusRecord = { ...r, id: 'protocol', category: 'STANDARD' };
const snapshot: InventorySnapshot = { source: 'Zenodo', sourceUrl: 'https://zenodo.org/api/records', capturedAt: '2026-12-15T00:00:00Z', scope: 'Fixture only', complete: true, records: [{ doi: r.identifier!, title: r.title, sourceRecordUrl: 'https://zenodo.org/records/123', versionDoi: r.identifier! }] };
const orcidSnapshot: InventorySnapshot = { ...snapshot, source: 'ORCID', sourceUrl: 'https://pub.orcid.org/v3.0/' + INSTITUTIONAL_ORCID + '/works', records: [{ ...snapshot.records[0], orcid: INSTITUTIONAL_ORCID, sourceRecordUrl: 'https://orcid.org/' + INSTITUTIONAL_ORCID }] };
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
  const report = reconcilePublications([r], []);
  assert.equal(report.state, 'HOLD');
  assert.equal(report.sources[0].missing, undefined);
  assert.equal(report.findings.filter(f => f.code === 'SOURCE_UNAVAILABLE').length, 2);
});
test('complete exact DOI evidence can match within scope', () => {
  assert.equal(reconcilePublications([r], [snapshot, orcidSnapshot]).state, 'MATCHED_WITHIN_SCOPE');
});
test('partial or conflicting evidence does not clear HOLD', () => {
  assert.equal(reconcilePublications([r], [{ ...snapshot, complete: false }, orcidSnapshot]).state, 'HOLD');
  const report = reconcilePublications([r], [snapshot, { ...orcidSnapshot, records: [{ ...orcidSnapshot.records[0], orcid: 'wrong' }] }]);
  assert.ok(report.findings.some(f => f.code === 'INVALID_EVIDENCE'));
});
test('missing external records and historical registered identities are flagged', () => {
  const report = reconcilePublications([r], [{ ...snapshot, records: [{ ...snapshot.records[0], doi: '10.5281/zenodo.456' }] }]);
  assert.ok(report.findings.some(f => f.code === 'EXTERNAL_NOT_REGISTERED'));
  assert.ok(report.findings.some(f => f.code === 'REGISTERED_NOT_IN_SNAPSHOT'));
  assert.equal(report.entries[0].records[0].id, 'deposit');
});
test('partial inventory cannot imply registered record absence', () => {
  const report = reconcilePublications([r], [{ ...snapshot, complete: false, records: [] }]);
  assert.ok(!report.findings.some(f => f.code === 'REGISTERED_NOT_IN_SNAPSHOT'));
});
test('self predecessor is unresolved', () => {
  assert.ok(buildPublicationRegistry([{ ...r, publication: { predecessorDoi: r.identifier } }]).findings.some(f => f.code === 'PREDECESSOR_UNRESOLVED'));
});
test('actual merged corpus unchanged by reconciliation', () => {
  const before = JSON.stringify(TA14_PUBLIC_CORPUS);
  const report = reconcilePublications(TA14_PUBLIC_CORPUS, []);
  assert.equal(report.state, 'HOLD');
  assert.equal(JSON.stringify(TA14_PUBLIC_CORPUS), before);
  assert.ok(report.entries.length > 0);
  console.log('Corpus records:', TA14_PUBLIC_CORPUS.length, 'Unique Zenodo DOI identities:', report.entries.length);
});
test('invalid source provenance cannot produce matches', () => {
  const report = reconcilePublications([r], [{ ...snapshot, sourceUrl: 'https://example.com/untrusted' }, orcidSnapshot]);
  assert.equal(report.sources[0].matched.size, 0);
  assert.equal(report.state, 'HOLD');
});
test('URL-only records are held visibly, not assigned an inferred DOI', () => {
  const record = { ...r, identifier: undefined, href: 'https://zenodo.org/records/123' };
  const report = reconcilePublications([record], [snapshot]);
  assert.equal(report.unresolvedRecords.length, 1);
  assert.equal(report.entries.length, 0);
  assert.equal(report.state, 'HOLD');
});
test('version/concept identity conflict is held', () => {
  const report = reconcilePublications([r], [{ ...snapshot, records: [{ ...snapshot.records[0], conceptDoi: r.identifier }] }, orcidSnapshot]);
  assert.ok(report.findings.some(f => f.code === 'CONCEPT_VERSION_COLLISION'));
  assert.equal(report.state, 'HOLD');
});
