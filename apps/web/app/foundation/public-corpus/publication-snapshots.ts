import type { InventorySnapshot } from './publication-continuity';

// No external snapshot has yet been independently retrieved and preserved.
// Do not enter estimated counts or mark an incomplete retrieval complete.
export const PUBLICATION_SNAPSHOTS: readonly InventorySnapshot[] = [];
