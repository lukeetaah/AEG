import { createAlternativeArchiveEntry, OFFICIAL_ARCHIVE } from './canon';
import type { AlternativeArchiveEntry, ArchiveEntry, RegionId } from './types';

export interface ArchiveState {
  official: ArchiveEntry[];
  alternative: AlternativeArchiveEntry[];
}

export function createArchiveState(): ArchiveState {
  return { official: OFFICIAL_ARCHIVE, alternative: [] };
}

export function appendAlternativeHistory(
  state: ArchiveState,
  input: Parameters<typeof createAlternativeArchiveEntry>[0],
): ArchiveState {
  const entry = createAlternativeArchiveEntry(input) as AlternativeArchiveEntry;
  return { ...state, alternative: [...state.alternative, entry] };
}

export function entriesForRegion(state: ArchiveState, regionId: RegionId): ArchiveEntry[] {
  return [...state.official, ...state.alternative].filter((entry) => entry.relatedRegionIds.includes(regionId));
}
