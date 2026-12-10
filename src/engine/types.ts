export type CanonStatus = 'official' | 'alternative';

export type RegionId =
  | 'capital-federal'
  | 'pampa-humeda'
  | 'sierras-centro'
  | 'noroeste-andino'
  | 'cuyo-valles'
  | 'litoral-subtropical'
  | 'costa-maritima'
  | 'sur-patagonico';

export type PartyId =
  | 'partido-tradicional'
  | 'partido-liberal'
  | 'movimiento-federal'
  | 'movimiento-popular'
  | 'partido-verde'
  | 'coalicion-tecnologica'
  | 'movimiento-conservador';

export type ActorRole =
  | 'ministro'
  | 'gobernador'
  | 'academico'
  | 'sindicalista'
  | 'legislador'
  | 'intendente';

export interface CanonSource {
  repository: string;
  commit: string;
  path: string;
  purpose: string;
}

export interface MacroRegion {
  id: RegionId;
  name: string;
  population: number;
  industries: string[];
  resources: string[];
  socialMood: number;
  culture: string;
  sourceIds: string[];
}

export interface PoliticalParty {
  id: PartyId;
  name: string;
  abbreviation: string;
  color: string;
  popularity: number;
  ideology: string;
}

export interface CanonicalActor {
  id: string;
  name: string;
  surname: string;
  role: ActorRole;
  regionId: RegionId;
  sourceRegionId: string;
  partyId: PartyId | null;
  influence: number;
  objective: string;
  continuityNote: string;
}

export type LaborOrganizationKind = 'central' | 'federacion' | 'movimiento-territorial';

export interface LaborOrganization {
  id: string;
  name: string;
  acronym: string;
  kind: LaborOrganizationKind;
  inspiration: string;
  canonicalUnionIds: string[];
  objective: string;
  interests: string[];
  currents: Array<{ id: string; name: string; priority: string }>;
  canonicalLeaderId?: string;
  leadershipModel: string;
}

export interface ArchiveEntry {
  id: string;
  status: CanonStatus;
  year?: number;
  title: string;
  summary: string;
  source?: CanonSource;
  relatedRegionIds: RegionId[];
  relatedActorIds: string[];
  tags: string[];
}

export interface AlternativeArchiveEntry extends ArchiveEntry {
  status: 'alternative';
  runId: string;
  canonicalImpact: 'does-not-rewrite-official-canon';
}

export type AICapabilityId =
  | 'administrative-automation'
  | 'economic-decision-support'
  | 'labor-transition'
  | 'power-concentration';

export interface AICapabilityStage {
  id: AICapabilityId;
  label: string;
  status: CanonStatus;
  description: string;
  questions: string[];
}

export interface AEGWorld {
  universeId: 'republica-del-sur';
  title: 'República del Sur';
  startYear: number;
  sourceCommit: string;
  regions: MacroRegion[];
  parties: PoliticalParty[];
  actors: CanonicalActor[];
  laborOrganizations: LaborOrganization[];
  officialArchive: ArchiveEntry[];
  aiStages: AICapabilityStage[];
}
