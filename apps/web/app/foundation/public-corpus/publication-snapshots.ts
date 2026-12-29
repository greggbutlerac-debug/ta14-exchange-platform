import type { InventorySnapshot, SnapshotAdmission } from './publication-continuity';

// No external snapshot has yet been independently retrieved and preserved.
// Do not enter estimated counts or mark an incomplete retrieval complete.
export const PUBLICATION_SNAPSHOTS: readonly InventorySnapshot[] = [];

// A separate reviewed admission is mandatory; never seed production with fixtures.
export const PUBLICATION_ADMISSIONS: readonly SnapshotAdmission[] = [];
