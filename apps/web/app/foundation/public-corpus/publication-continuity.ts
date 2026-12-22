import { createHash } from 'node:crypto';
import type { CorpusRecord } from './corpus';

export type PublicationMetadata = {
  versionDoi?: string;
  conceptDoi?: string;
  version?: string;
  predecessorDoi?: string;
  orcid?: string;
  architecture?: string;
  showroomPath?: string;
};

export type EvidenceSource = 'Zenodo' | 'ORCID';
export type ExternalPublication = PublicationMetadata & {
  doi: string;
  title: string;
  sourceRecordUrl: string;
};
export type InventorySnapshot = {
  source: EvidenceSource;
  capturedAt: string;
  sourceUrl: string;
  // True only after all pages in the declared scope are retrieved and preserved.
  complete: boolean;
  scope: string;
  records: readonly ExternalPublication[];
  coverage: InventoryCoverage;
};

// A fixed, versioned scope: all public Zenodo versions attributed to this ORCID,
// or all public ORCID works projected to Zenodo version DOI identities.
export type InventoryCoverage = {
  policy: 'TA14_ORCID_ALL_VERSIONS_V1';
  authorOrcid: string;
  sourceTotal: number;
  pages: readonly {
    offset: number;
    sourceCount: number;
    projectedCount: number;
    rawSha256: string;
    archivePath: string;
  }[];
};

// Separate reviewed admission, bound to the exact normalized snapshot.
// The review must examine the archived source bytes, pagination and projection.
// A digest is an integrity binding, not proof of origin or reviewer independence.
export type SnapshotAdmission = {
  snapshotSha256: string;
  reviewer: string;
  reviewedAt: string;
  evidenceRef: string;
};

export function snapshotDigest(snapshot: InventorySnapshot): string {
  return createHash('sha256').update(JSON.stringify(snapshot)).digest('hex');
}

export type PublicationEntry = {
  doi: string;
  records: CorpusRecord[];
  metadata?: PublicationMetadata;
};
export type ReconciliationFinding = {
  code: string;
  source: EvidenceSource | 'Registry';
  doi?: string;
  detail: string;
};

export const INSTITUTIONAL_ORCID = '0009-0009-9526-9734';
export function normalizeDoi(input?: string): string | undefined {
  const doi = input?.trim().replace(/^doi:\s*/i, '').replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, '').toLowerCase();
  return doi && /^10\.\d{4,9}\/[^\s]+$/.test(doi) ? doi : undefined;
}
function zenodoDoi(input?: string): string | undefined {
  const doi = normalizeDoi(input);
  return doi && /^10\.5281\/zenodo\.\d+$/.test(doi) ? doi : undefined;
}
function sourceUrlValid(value: string, source: EvidenceSource) {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    return url.protocol === 'https:' && !url.username && !url.password && !url.port && (source === 'Zenodo' ? host === 'zenodo.org' : host === 'orcid.org' || host === 'pub.orcid.org');
  } catch { return false; }
}
function inventoryEndpoint(snapshot: InventorySnapshot): boolean {
  if (!sourceUrlValid(snapshot.sourceUrl, snapshot.source)) return false;
  const url = new URL(snapshot.sourceUrl);
  if (snapshot.source === 'ORCID') {
    return url.hostname === 'pub.orcid.org' &&
      url.pathname === '/v3.0/' + INSTITUTIONAL_ORCID + '/works' && !url.search;
  }
  return url.pathname === '/api/records' &&
    url.searchParams.getAll('q').length === 1 &&
    url.searchParams.get('q') === 'creators.orcid:' + INSTITUTIONAL_ORCID &&
    url.searchParams.getAll('all_versions').length === 1 &&
    url.searchParams.get('all_versions') === 'true' &&
    [...url.searchParams.keys()].every(key => ['q', 'all_versions'].includes(key));
}

function coverageValid(snapshot: InventorySnapshot): boolean {
  const c = snapshot.coverage;
  if (!c || c.policy !== 'TA14_ORCID_ALL_VERSIONS_V1' ||
      c.authorOrcid !== INSTITUTIONAL_ORCID || !Number.isSafeInteger(c.sourceTotal) ||
      c.sourceTotal < 1 || !Array.isArray(c.pages) || !c.pages.length) return false;
  let offset = 0;
  let projected = 0;
  const paths = new Set<string>();
  const hashes = new Set<string>();
  for (const p of c.pages) {
    if (p.offset !== offset || !Number.isSafeInteger(p.sourceCount) || p.sourceCount < 1 ||
        !Number.isSafeInteger(p.projectedCount) || p.projectedCount < 0 ||
        p.projectedCount > p.sourceCount || !/^[a-f0-9]{64}$/.test(p.rawSha256) ||
        !p.archivePath?.trim() || paths.has(p.archivePath) || hashes.has(p.rawSha256)) return false;
    paths.add(p.archivePath);
    hashes.add(p.rawSha256);
    offset += p.sourceCount;
    projected += p.projectedCount;
  }
  return offset === c.sourceTotal && projected === snapshot.records.length;
}

function admitted(snapshot: InventorySnapshot, admissions: readonly SnapshotAdmission[]): boolean {
  const digest = snapshotDigest(snapshot);
  return admissions.some(a => a.snapshotSha256 === digest && Boolean(a.reviewer.trim()) &&
    Boolean(a.evidenceRef.trim()) && Number.isFinite(Date.parse(a.reviewedAt)) &&
    Date.parse(a.reviewedAt) >= Date.parse(snapshot.capturedAt) &&
    Date.parse(a.reviewedAt) <= Date.now());
}

function recordUrlValid(item: ExternalPublication, source: EvidenceSource, doi: string): boolean {
  if (!sourceUrlValid(item.sourceRecordUrl, source)) return false;
  const url = new URL(item.sourceRecordUrl);
  if (source === 'Zenodo') {
    const id = doi.slice('10.5281/zenodo.'.length);
    return url.pathname === '/records/' + id || url.pathname === '/api/records/' + id;
  }
  const prefix = url.hostname === 'pub.orcid.org' ? '/v3.0/' : '/';
  const path = prefix + INSTITUTIONAL_ORCID + '/work/';
  return url.pathname.startsWith(path) && /^\d+$/.test(url.pathname.slice(path.length));
}

function titleKey(title: string) {
  return title.trim().toLowerCase().replace(/\s+/g, ' ');
}

// Walk all declared predecessor edges (including mixed-source edges).
function lineageCycles(edges: Map<string, Set<string>>): string[] {
  const active = new Set<string>();
  const done = new Set<string>();
  const cycles = new Set<string>();
  const visit = (doi: string) => {
    if (active.has(doi)) { cycles.add(doi); return; }
    if (done.has(doi)) return;
    active.add(doi);
    for (const predecessor of edges.get(doi) ?? []) visit(predecessor);
    active.delete(doi);
    done.add(doi);
  };
  for (const doi of edges.keys()) visit(doi);
  return [...cycles].sort();
}
function addEdge(edges: Map<string, Set<string>>, doi: string, predecessor?: string) {
  const prev = zenodoDoi(predecessor);
  if (!prev) return;
  const list = edges.get(doi) ?? new Set<string>();
  list.add(prev);
  edges.set(doi, list);
}

// Identity is by exact DOI, not title. A protocol and deposit may be two
// legitimate corpus views of one DOI; neither original record is removed.
export function buildPublicationRegistry(corpus: readonly CorpusRecord[]) {
  const entries = new Map<string, PublicationEntry>();
  const findings: ReconciliationFinding[] = [];
  const unresolvedRecords: CorpusRecord[] = [];
  for (const record of corpus) {
    const doi = zenodoDoi(record.identifier);
    if (!doi) {
      if (record.category === 'ZENODO') {
        unresolvedRecords.push(record);
        findings.push({ code: 'DOI_UNRESOLVED', source: 'Registry', detail: record.id + ': no explicit Zenodo DOI' });
      }
      continue;
    }
    let entry = entries.get(doi);
    if (!entry) {
      entry = { doi, records: [] };
      entries.set(doi, entry);
    }
    entry.records.push(record);
    if (record.publication) {
      if (entry.metadata && JSON.stringify(entry.metadata) !== JSON.stringify(record.publication)) {
        findings.push({ code: 'METADATA_CONFLICT', source: 'Registry', doi, detail: 'Corpus views declare different publication metadata.' });
      } else entry.metadata = record.publication;
    }
  }
  for (const entry of entries.values()) {
    const categories = new Set<string>();
    for (const record of entry.records) {
      if (categories.has(record.category)) findings.push({ code: 'DUPLICATE_VIEW', source: 'Registry', doi: entry.doi, detail: 'Repeated DOI within category ' + record.category });
      categories.add(record.category);
    }
    const previous = zenodoDoi(entry.metadata?.predecessorDoi);
    if (entry.metadata?.predecessorDoi && (!previous || previous === entry.doi || !entries.has(previous))) {
      findings.push({ code: 'PREDECESSOR_UNRESOLVED', source: 'Registry', doi: entry.doi, detail: 'Declared predecessor is invalid, self-referential, or absent.' });
    }
  }
  const edges = new Map<string, Set<string>>();
  for (const entry of entries.values()) for (const record of entry.records) {
    addEdge(edges, entry.doi, record.publication?.predecessorDoi);
  }
  for (const doi of lineageCycles(edges)) findings.push({ code: 'LINEAGE_CYCLE', source: 'Registry', doi, detail: 'Circular predecessor chain.' });
  return { entries: [...entries.values()].sort((a, b) => a.doi.localeCompare(b.doi)), unresolvedRecords, findings };
}

// Only exact DOI matches count. Concept DOI, title, and author-name similarity
// are not used to silently infer a version or ORCID attribution.
export function reconcilePublications(corpus: readonly CorpusRecord[], snapshots: readonly InventorySnapshot[], admissions: readonly SnapshotAdmission[] = []) {
  const registry = buildPublicationRegistry(corpus);
  const findings = [...registry.findings];
  const known = new Map(registry.entries.map(entry => [entry.doi, entry]));
  const sources = (['Zenodo', 'ORCID'] as const).map(source => {
    const candidates = snapshots.filter(snapshot => snapshot.source === source);
    const snapshot = candidates.sort((a, b) => Date.parse(b.capturedAt) - Date.parse(a.capturedAt))[0];
    const matched = new Map<string, ExternalPublication>();
    if (!snapshot) {
      findings.push({ code: 'SOURCE_UNAVAILABLE', source, detail: 'No external inventory snapshot preserved.' });
      return { source, state: 'HOLD' as const, capturedAt: undefined, scope: undefined, matched, observed: undefined, missing: undefined };
    }
    const valid = Boolean(snapshot.scope.trim() && inventoryEndpoint(snapshot) &&
      Number.isFinite(Date.parse(snapshot.capturedAt)) && Date.parse(snapshot.capturedAt) <= Date.now());
    const reviewed = valid && admitted(snapshot, admissions);
    if (!reviewed) findings.push({ code: 'EVIDENCE_NOT_ADMITTED', source, detail: 'No independent review bound to this exact snapshot and archived evidence.' });
    const complete = snapshot.complete && valid && reviewed && coverageValid(snapshot) && snapshot.records.length > 0;
    if (!complete) findings.push({ code: 'INVENTORY_INCOMPLETE', source, detail: 'Inventory is empty, partial, or lacks required provenance.' });
    if (!valid || !reviewed) return { source, state: 'HOLD' as const, capturedAt: undefined, scope: undefined, matched, observed: undefined, missing: undefined };
    let observed = 0;
    let missing = 0;
    const seen = new Set<string>();
    for (const item of snapshot.records) {
      const doi = zenodoDoi(item.doi);
      if (!doi) {
        findings.push({ code: 'INVALID_EVIDENCE', source, detail: 'Invalid DOI in the scoped projection.' });
        continue;
      }
      if (!item.title.trim() || !recordUrlValid(item, source, doi) || item.orcid !== INSTITUTIONAL_ORCID || zenodoDoi(item.versionDoi) !== doi) {
        findings.push({ code: 'INVALID_EVIDENCE', source, doi, detail: 'Missing source-level evidence or expected ORCID attribution.' });
        continue;
      }
      if (seen.has(doi)) {
        findings.push({ code: 'DUPLICATE_EXTERNAL_DOI', source, doi, detail: 'Repeated DOI in external snapshot.' });
        continue;
      }
      seen.add(doi);
      observed++;
      const entry = known.get(doi);
      if (!entry) {
        missing++;
        findings.push({ code: 'EXTERNAL_NOT_REGISTERED', source, doi, detail: item.title });
      } else {
        matched.set(doi, item);
        if (!entry.records.some(record => titleKey(record.title) === titleKey(item.title))) {
          findings.push({ code: 'TITLE_REVIEW', source, doi, detail: 'Exact DOI matches; titles differ and require review.' });
        }
        if (item.versionDoi && normalizeDoi(item.versionDoi) !== doi) findings.push({ code: 'VERSION_IDENTITY_CONFLICT', source, doi, detail: 'Version DOI differs from the matched identity.' });
        if (item.conceptDoi && normalizeDoi(item.conceptDoi) === doi) findings.push({ code: 'CONCEPT_VERSION_COLLISION', source, doi, detail: 'Concept and version DOI must remain distinct.' });
        if (item.predecessorDoi && (!known.has(normalizeDoi(item.predecessorDoi) ?? '') || normalizeDoi(item.predecessorDoi) === doi)) findings.push({ code: 'PREDECESSOR_UNRESOLVED', source, doi, detail: 'External predecessor is not established in registered history.' });
        for (const field of ['versionDoi', 'conceptDoi', 'predecessorDoi'] as const) {
          if (item[field] && !zenodoDoi(item[field])) findings.push({ code: 'INVALID_LINEAGE_DOI', source, doi, detail: field + ' is not a Zenodo DOI.' });
          if (item[field] && entry.metadata?.[field] && normalizeDoi(item[field]) !== normalizeDoi(entry.metadata[field])) findings.push({ code: 'LINEAGE_CONFLICT', source, doi, detail: field + ' disagrees with registered metadata.' });
        }
      }
    }
    if (complete && !findings.some(f => f.source === source && ['INVALID_EVIDENCE', 'DUPLICATE_EXTERNAL_DOI'].includes(f.code))) for (const doi of known.keys()) {
      if (!seen.has(doi)) findings.push({ code: 'REGISTERED_NOT_IN_SNAPSHOT', source, doi, detail: 'Not observed in declared inventory scope; investigate, do not delete.' });
    }
    return { source, state: !complete || findings.some(f => f.source === source) ? 'HOLD' as const : 'MATCHED' as const, capturedAt: snapshot.capturedAt, scope: 'TA14_ORCID_ALL_VERSIONS_V1 — ' + INSTITUTIONAL_ORCID, matched, observed, missing };
  });
  // Compare independent projections even when institutional fields are absent.
  const edges = new Map<string, Set<string>>();
  for (const entry of registry.entries) {
    for (const record of entry.records) addEdge(edges, entry.doi, record.publication?.predecessorDoi);
    const z = sources[0].matched.get(entry.doi);
    const o = sources[1].matched.get(entry.doi);
    for (const item of [z, o]) addEdge(edges, entry.doi, item?.predecessorDoi);
    if (!z || !o) continue;
    for (const field of ['versionDoi', 'conceptDoi', 'predecessorDoi', 'version', 'orcid'] as const) {
      const left = z[field], right = o[field];
      const normalize = field.endsWith('Doi') ? normalizeDoi : (value: string) => value.trim();
      if (left && right && normalize(left) !== normalize(right)) {
        findings.push({ code: 'CROSS_SOURCE_CONFLICT', source: 'Registry', doi: entry.doi, detail: field + ' conflicts between Zenodo and ORCID.' });
      }
    }
    if (titleKey(z.title) !== titleKey(o.title)) {
      findings.push({ code: 'CROSS_SOURCE_CONFLICT', source: 'Registry', doi: entry.doi, detail: 'Titles disagree between external sources.' });
    }
  }
  for (const doi of lineageCycles(edges)) if (!findings.some(f => f.code === 'LINEAGE_CYCLE' && f.doi === doi)) {
    findings.push({ code: 'LINEAGE_CYCLE', source: 'Registry', doi, detail: 'Circular predecessor chain across evidence sources.' });
  }
  return { ...registry, findings, sources, state: findings.length || sources.some(source => source.state !== 'MATCHED') ? 'HOLD' as const : 'MATCHED_WITHIN_SCOPE' as const };
}
