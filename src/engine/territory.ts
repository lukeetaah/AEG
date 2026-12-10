import { CANONICAL_REGIONS, normalizeRegionId } from './canon';
import type { MacroRegion, RegionId } from './types';

export interface TerritorialControl {
  regionId: RegionId;
  influence: number;
  controlledBy: string | null;
  pressure: number;
  activeNodes: string[];
}

export const INITIAL_TERRITORIAL_CONTROL: TerritorialControl[] = CANONICAL_REGIONS.map((region) => ({
  regionId: region.id,
  influence: 0,
  controlledBy: null,
  pressure: Math.max(0, -region.socialMood),
  activeNodes: region.resources.slice(0, 2),
}));

export function regionById(regionId: string): MacroRegion {
  const normalized = normalizeRegionId(regionId);
  return CANONICAL_REGIONS.find((region) => region.id === normalized) ?? CANONICAL_REGIONS[0];
}

export function regionLabel(regionId: string): string {
  return regionById(regionId).name;
}
