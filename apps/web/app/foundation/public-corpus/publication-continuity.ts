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
};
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
    return url.protocol === 'https:' && (source === 'Zenodo' ? host === 'zenodo.org' : host === 'orcid.org' || host === 'pub.orcid.org');
  } catch { return false; }
}
function titleKey(title: string) {
  return title.trim().toLowerCase().replace(/\s+/g, ' ');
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
  return { entries: [...entries.values()].sort((a, b) => a.doi.localeCompare(b.doi)), unresolvedRecords, findings };
}

// Only exact DOI matches count. Concept DOI, title, and author-name similarity
// are not used to silently infer a version or ORCID attribution.
export function reconcilePublications(corpus: readonly CorpusRecord[], snapshots: readonly InventorySnapshot[]) {
  const registry = buildPublicationRegistry(corpus);
  const findings = [...registry.findings];
  const known = new Map(registry.entries.map(entry => [entry.doi, entry]));
  const sources = (['Zenodo', 'ORCID'] as const).map(source => {
    const candidates = snapshots.filter(snapshot => snapshot.source === source);
    const snapshot = candidates.sort((a, b) => b.capturedAt.localeCompare(a.capturedAt))[0];
    const matched = new Map<string, ExternalPublication>();
    if (!snapshot) {
      findings.push({ code: 'SOURCE_UNAVAILABLE', source, detail: 'No external inventory snapshot preserved.' });
      return { source, state: 'HOLD' as const, capturedAt: undefined, scope: undefined, matched, observed: undefined, missing: undefined };
    }
    const valid = Boolean(snapshot.scope.trim() && sourceUrlValid(snapshot.sourceUrl, source) && Number.isFinite(Date.parse(snapshot.capturedAt)));
    const complete = snapshot.complete && valid && snapshot.records.length > 0;
    if (!complete) findings.push({ code: 'INVENTORY_INCOMPLETE', source, detail: 'Inventory is empty, partial, or lacks required provenance.' });
    if (!valid) return { source, state: 'HOLD' as const, capturedAt: undefined, scope: undefined, matched, observed: undefined, missing: undefined };
    let observed = 0;
    let missing = 0;
    const seen = new Set<string>();
    for (const item of snapshot.records) {
      const doi = zenodoDoi(item.doi);
      if (!doi) continue; // Scope is Zenodo DOI-bearing entries, not all ORCID works.
      if (!item.title.trim() || !sourceUrlValid(item.sourceRecordUrl, source) || (source === 'ORCID' && item.orcid !== INSTITUTIONAL_ORCID)) {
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
        if (item.conceptDoi && normalizeDoi(item.conceptDoi) === normalizeDoi(item.versionDoi)) findings.push({ code: 'CONCEPT_VERSION_COLLISION', source, doi, detail: 'Concept and version DOI must remain distinct.' });
        if (item.predecessorDoi && (!known.has(normalizeDoi(item.predecessorDoi) ?? '') || normalizeDoi(item.predecessorDoi) === doi)) findings.push({ code: 'PREDECESSOR_UNRESOLVED', source, doi, detail: 'External predecessor is not established in registered history.' });
        for (const field of ['versionDoi', 'conceptDoi', 'predecessorDoi'] as const) {
          if (item[field] && !zenodoDoi(item[field])) findings.push({ code: 'INVALID_LINEAGE_DOI', source, doi, detail: field + ' is not a Zenodo DOI.' });
          if (item[field] && entry.metadata?.[field] && normalizeDoi(item[field]) !== normalizeDoi(entry.metadata[field])) findings.push({ code: 'LINEAGE_CONFLICT', source, doi, detail: field + ' disagrees with registered metadata.' });
        }
      }
    }
    if (complete) for (const doi of known.keys()) {
      if (!seen.has(doi)) findings.push({ code: 'REGISTERED_NOT_IN_SNAPSHOT', source, doi, detail: 'Not observed in declared inventory scope; investigate, do not delete.' });
    }
    return { source, state: !complete || findings.some(f => f.source === source) ? 'HOLD' as const : 'MATCHED' as const, capturedAt: snapshot.capturedAt, scope: snapshot.scope, matched, observed, missing };
  });
  return { ...registry, findings, sources, state: findings.length || sources.some(source => source.state !== 'MATCHED') ? 'HOLD' as const : 'MATCHED_WITHIN_SCOPE' as const };
}
