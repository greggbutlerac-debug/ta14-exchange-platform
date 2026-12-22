# Publication continuity — evidence boundary

The existing corpus remains the canonical institutional ledger. The reconciliation
view groups explicit Zenodo DOIs without modifying or removing corpus records.
A standard and its deposit are distinct category views, not duplicate publications.
URL-only records require identification; a record URL is not proof of a DOI role.

Before adding a snapshot to publication-snapshots.ts:

- Preserve the source response and retrieval timestamp, source URL, exact query
  and pagination scope outside the normalized projection. Obtain all pages;
  otherwise mark the snapshot incomplete.
- Zenodo: distinguish record/version DOI and concept DOI using source metadata.
  Do not infer predecessor or concept DOI from sequential record numbers.
- ORCID: use public works for 0009-0009-9526-9734. Preserve the work URL and
  verify the attribution. This reconciliation examines Zenodo DOI-bearing works
  only, not the full count of all ORCID works.
- Normalize exact DOI identities; retain source titles and provenance. Similar
  titles are not identity evidence. Flag duplicates and unresolved history.
- Review snapshot provenance independently before inclusion. The engine
  validates structure, not authenticity of a manually populated snapshot.
- A complete snapshot permits bidirectional comparison only within its
  declared scope. Neither a match nor an internal integrity pass proves global
  completeness. Do not delete historical records when a current source omits them.
- Keep prior snapshots in version control; the dashboard uses the most recent
  captured snapshot per source.

Initial state: no admitted external snapshots. HOLD is mandatory. The dashboard
reports unavailable observations as unknown rather than treating them as zero.

Regression: run npm test -- publication-continuity.test.ts, npm run typecheck,
and npm run build before merge. Confirm the prior corpus records and ordering
are preserved and the new links resolve in the preview.

## PCR-003 evidence admission and scope
- Fixed policy TA14_ORCID_ALL_VERSIONS_V1: Zenodo query `creators.orcid:0009-0009-9526-9734` with `all_versions=true`; ORCID public works endpoint for that same ORCID. Validate the live service query semantics before admitting real evidence. The normalized projection includes only established Zenodo version DOIs; concept DOI roles must be separately evidenced.
- Record the source-reported total and contiguous zero-based page offsets, source counts, projected counts, unique archived raw-response paths and SHA-256 digests. The total and projection must reconcile. Missing pages, invalid records or duplicate DOI identities cannot establish absence.
- Independent examiner must rehash raw bytes, verify retrieval URLs and actual scope, validate source authority and exact DOI/ORCID mapping, and reproduce the normalized projection. Put their evidence reference and review date in the separate PUBLICATION_ADMISSIONS list, bound to snapshotDigest of the exact JSON projection (including coverage). No automatic authenticity or independence claim is made by the engine. The engine checks admission and manifest consistency; it does not fetch or rehash remote archives.
- The engine checks predecessor cycles across institutional and external declarations and conflicts between independent source metadata. Conflicts keep the overall state HOLD even when an exact DOI match is observed.
- No real snapshots or admissions are included in this increment. Synthetic fixture admissions are test-only.
