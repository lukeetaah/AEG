import type {
  AEGWorld,
  AICapabilityStage,
  ArchiveEntry,
  AlternativeArchiveEntry,
  CanonSource,
  CanonicalActor,
  LaborOrganization,
  MacroRegion,
  PoliticalParty,
  RegionId,
} from './types';

export const CANON_REPOSITORY = 'https://github.com/lukeetaah/mandato';
export const CANON_COMMIT = 'b32a6bd992be74a6e21e76b6a73d1b8c45f16e09';
export const CANON_AUDITED_ON = '2026-12-10';

export const SOURCE_FILES = {
  constants: 'src/engine/constants.ts',
  types: 'src/engine/types.ts',
  actors: 'src/engine/actors.ts',
  events: 'src/engine/event-generator.ts',
  simulation: 'src/engine/simulation.ts',
  decisions: 'src/engine/decisions.ts',
  provinces: 'src/engine/provinces.ts',
  headlines: 'src/engine/headlines.ts',
  scars: 'src/engine/scars.ts',
  intro: 'src/pages/MandateIntro.tsx',
} as const;

const source = (path: string, purpose: string): CanonSource => ({
  repository: CANON_REPOSITORY,
  commit: CANON_COMMIT,
  path,
  purpose,
});

export const CANONICAL_REGIONS: MacroRegion[] = [
  {
    id: 'capital-federal',
    name: 'Distrito Federal Metropolitano',
    population: 3_100_000,
    industries: ['servicios', 'tecnologia', 'comercio'],
    resources: ['Puerto ultramarino', 'Centro financiero', 'Nodos de fibra óptica'],
    socialMood: 15,
    culture: 'Sede bancaria, burocracia central, medios concentrados y ritmo frenético.',
    sourceIds: ['capital-federal'],
  },
  {
    id: 'pampa-humeda',
    name: 'Pampa Agrícola Central',
    population: 4_900_000,
    industries: ['agricultura', 'ganaderia', 'industria'],
    resources: ['Suelos fértiles', 'Cuenca sojera', 'Complejo agroexportador'],
    socialMood: 5,
    culture: 'Tradición agroganadera, arraigo a la tierra y resistencia a las retenciones del Estado.',
    sourceIds: ['pampa-humeda', 'pampa-central'],
  },
  {
    id: 'sierras-centro',
    name: 'Sierras del Centro',
    population: 3_600_000,
    industries: ['industria', 'tecnologia', 'turismo', 'comercio'],
    resources: ['Polo metalmecánico', 'Cluster de software', 'Cuenca turística serrana'],
    socialMood: -5,
    culture: 'Polo tecnológico-educativo, contracultura estudiantil y parques automotrices.',
    sourceIds: ['sierras-centro', 'sierra-industrial'],
  },
  {
    id: 'noroeste-andino',
    name: 'Noroeste Andino',
    population: 1_600_000,
    industries: ['mineria', 'turismo', 'agricultura'],
    resources: ['Salares de litio', 'Yacimientos de cobre', 'Patrimonio arqueológico'],
    socialMood: -18,
    culture: 'Comunidades ancestrales, artesanía, turismo cultural y tensión minera.',
    sourceIds: ['noroeste-andino'],
  },
  {
    id: 'cuyo-valles',
    name: 'Cuyo y Valles Secos',
    population: 1_900_000,
    industries: ['agricultura', 'mineria', 'energia', 'turismo'],
    resources: ['Riego por goteo', 'Bodegas vitivinícolas', 'Parques solares'],
    socialMood: -8,
    culture: 'Cultura del agua, enoturismo, sol perpetuo y conservadurismo institucional.',
    sourceIds: ['cuyo-valles', 'cuyo-vinicola'],
  },
  {
    id: 'litoral-subtropical',
    name: 'Litoral Subtropical',
    population: 2_400_000,
    industries: ['agricultura', 'pesca', 'turismo', 'energia'],
    resources: ['Acuífero hídrico', 'Biomasa forestal', 'Represa hidroeléctrica'],
    socialMood: -12,
    culture: 'Frontera fluvial, biodiversidad, festivales chamameceros y agricultura de huerta.',
    sourceIds: ['litoral-subtropical'],
  },
  {
    id: 'costa-maritima',
    name: 'Costa Marítima Atlántica',
    population: 1_700_000,
    industries: ['turismo', 'pesca', 'comercio'],
    resources: ['Plataforma pesquera', 'Infraestructura hotelera', 'Astillero naval'],
    socialMood: 8,
    culture: 'Economía estacional de verano, pesca congelada, casinos y turismo masivo.',
    sourceIds: ['costa-maritima'],
  },
  {
    id: 'sur-patagonico',
    name: 'Sur Estepario Patagónico',
    population: 850_000,
    industries: ['energia', 'turismo', 'pesca', 'mineria'],
    resources: ['Yacimiento no convencional', 'Vientos eólicos', 'Reserva de agua dulce'],
    socialMood: 12,
    culture: 'Estepa eólica, enclaves hidrocarburíferos, glaciares y aislamiento soberano.',
    sourceIds: ['sur-patagonico'],
  },
];

export const CANONICAL_PARTIES: PoliticalParty[] = [
  { id: 'partido-tradicional', name: 'Partido Tradicional', abbreviation: 'PT', color: '#4c83c3', popularity: 25, ideology: 'Estado activo, salud, educación y disciplina territorial.' },
  { id: 'partido-liberal', name: 'Partido Liberal', abbreviation: 'PL', color: '#d99a42', popularity: 18, ideology: 'Mercado, comercio, libertades y reducción del tamaño del Estado.' },
  { id: 'movimiento-federal', name: 'Movimiento Federal', abbreviation: 'MF', color: '#8064b7', popularity: 15, ideology: 'Autonomía provincial y federalismo como condición de gobernabilidad.' },
  { id: 'movimiento-popular', name: 'Movimiento Popular', abbreviation: 'MP', color: '#2a9d74', popularity: 22, ideology: 'Protección social, trabajo, salud y presencia estatal.' },
  { id: 'partido-verde', name: 'Partido Verde', abbreviation: 'PV', color: '#4cab65', popularity: 8, ideology: 'Ambiente, libertades, tecnología y transición productiva.' },
  { id: 'coalicion-tecnologica', name: 'Coalición Tecnológica', abbreviation: 'CT', color: '#3199ae', popularity: 10, ideology: 'Tecnología, educación, inversión y apertura internacional.' },
  { id: 'movimiento-conservador', name: 'Movimiento Conservador', abbreviation: 'MC', color: '#b45454', popularity: 12, ideology: 'Seguridad, orden institucional y valores tradicionales.' },
];

export const CANONICAL_ACTORS: CanonicalActor[] = [
  { id: 'actor-ministra-economia', name: 'Elena', surname: 'Santillán', role: 'ministro', regionId: 'capital-federal', sourceRegionId: 'capital-federal', partyId: 'partido-tradicional', influence: 90, objective: 'Frenar la aceleración inflacionaria y sanear las cuentas públicas.', continuityNote: 'Actor económico central de MI MANDATO; AEG conserva su capacidad de veto técnico.' },
  { id: 'actor-jefe-gabinete', name: 'Ignacio', surname: 'Carrizo', role: 'ministro', regionId: 'sierras-centro', sourceRegionId: 'sierra-industrial', partyId: 'partido-tradicional', influence: 85, objective: 'Garantizar la gobernabilidad y negociar acuerdos parlamentarios.', continuityNote: 'Su referencia territorial se normaliza desde el alias legado sierra-industrial.' },
  { id: 'actor-gobernadora-norte', name: 'Lucía', surname: 'Benítez', role: 'gobernador', regionId: 'noroeste-andino', sourceRegionId: 'noroeste-andino', partyId: 'movimiento-popular', influence: 80, objective: 'Obtener partidas adicionales para infraestructura del Norte.', continuityNote: 'Gobernadora con agenda federal y tensión minera ya establecida.' },
  { id: 'actor-gobernador-sur', name: 'Gastón', surname: 'Roldán', role: 'gobernador', regionId: 'sur-patagonico', sourceRegionId: 'sur-patagonico', partyId: 'partido-liberal', influence: 82, objective: 'Defender la autonomía de las regalías hidrocarburíferas y mineras del Sur.', continuityNote: 'Nodo territorial clave para energía, regalías y federalismo.' },
  { id: 'actor-presidente-banco-central', name: 'Marcelo', surname: 'Lagos', role: 'academico', regionId: 'capital-federal', sourceRegionId: 'capital-federal', partyId: null, influence: 88, objective: 'Preservar las reservas metálicas y frenar la sangría de divisas.', continuityNote: 'Autoridad financiera; AEG lo trata como institución y no como facción jugable.' },
  { id: 'actor-lider-sindical', name: 'Rubén', surname: 'Toledo', role: 'sindicalista', regionId: 'sierras-centro', sourceRegionId: 'sierra-industrial', partyId: 'movimiento-popular', influence: 85, objective: 'Exigir paritarias salariales por encima de la inflación anual.', continuityNote: 'Principal puente canónico para el protagonismo sindical de AEG.' },
  { id: 'actor-lider-opositora', name: 'Mariana', surname: 'Mansilla', role: 'legislador', regionId: 'capital-federal', sourceRegionId: 'capital-federal', partyId: 'partido-liberal', influence: 87, objective: 'Erosionar la aprobación oficial e instalar una agenda de fiscalización.', continuityNote: 'Oposición nacional y productora de presión mediática.' },
  { id: 'actor-empresario-influyente', name: 'Arturo', surname: 'Paz Barreto', role: 'intendente', regionId: 'pampa-humeda', sourceRegionId: 'pampa-central', partyId: null, influence: 92, objective: 'Reducir retenciones e impuestos a la producción industrial y agropecuaria.', continuityNote: 'Su referencia territorial se normaliza desde el alias legado pampa-central.' },
];

export const LABOR_ORGANIZATIONS: LaborOrganization[] = [
  {
    id: 'gpt',
    name: 'Gran Pacto del Trabajo',
    acronym: 'GPT',
    kind: 'central',
    inspiration: 'Central sindical confederada de tradición nacional, reconocible sin copiar nombres ni identidades visuales reales.',
    canonicalUnionIds: ['union-transporte', 'union-comercio', 'union-industria', 'union-metalurgica', 'union-petrolera', 'union-pesca', 'union-rural', 'union-gastronomica', 'union-minera'],
    objective: 'Convertir capacidad de movilización y control productivo en negociación salarial, empleo protegido y presencia en la transición tecnológica.',
    interests: ['Paritarias', 'empleo industrial', 'obra pública', 'control de la reconversión laboral', 'autonomía gremial'],
    currents: [
      { id: 'gpt-productivista', name: 'Productivistas', priority: 'Asegurar actividad y puestos aunque implique pactar con empresas.' },
      { id: 'gpt-confederal', name: 'Confederales', priority: 'Preservar la mesa nacional y el poder de los gremios grandes.' },
      { id: 'gpt-base', name: 'Delegados de base', priority: 'Reducir privilegios internos y hacer vinculante la consulta a afiliados.' },
    ],
    canonicalLeaderId: 'actor-lider-sindical',
    leadershipModel: 'Rubén Toledo es el puente canónico; las conducciones sectoriales se disputan la línea interna en cada partida.',
  },
  {
    id: 'cst',
    name: 'Central Solidaria de Trabajadores',
    acronym: 'CST',
    kind: 'central',
    inspiration: 'Central de trabajadores de orientación territorial y comunitaria, inspirada en la tradición de las CTA sin replicarla.',
    canonicalUnionIds: ['union-rural', 'union-pesca', 'union-gastronomica'],
    objective: 'Representar trabajadores informales, cooperativas, servicios comunitarios y quienes quedan fuera de la negociación clásica.',
    interests: ['Reconocimiento de cooperativas', 'ingreso mínimo', 'cuidados', 'economía popular', 'participación territorial'],
    currents: [
      { id: 'cst-territorial', name: 'Territoriales', priority: 'Priorizar comedores, cuidados y organización barrial.' },
      { id: 'cst-autonomia', name: 'Autonomistas', priority: 'Evitar dependencia partidaria y negociar con cualquier gobierno.' },
      { id: 'cst-servicios', name: 'Servicios públicos', priority: 'Defender educación, salud y transporte como trabajo estratégico.' },
    ],
    leadershipModel: 'Dirección colegiada por delegaciones regionales; no se la reduce a una sola figura carismática.',
  },
  {
    id: 'mtt',
    name: 'Movimiento de Trabajadores Territoriales',
    acronym: 'MTT',
    kind: 'movimiento-territorial',
    inspiration: 'Red de organizaciones sociales y laborales de base.',
    canonicalUnionIds: [],
    objective: 'Sostener representación allí donde el empleo formal, el Estado y el sindicato llegan tarde.',
    interests: ['Alimentos', 'vivienda', 'formación', 'obra local', 'acceso a datos públicos'],
    currents: [
      { id: 'mtt-cooperativo', name: 'Cooperativistas', priority: 'Crear producción y servicios propios.' },
      { id: 'mtt-reivindicativo', name: 'Reivindicativos', priority: 'Movilizar hasta obtener respuesta presupuestaria.' },
      { id: 'mtt-negociador', name: 'Negociadores locales', priority: 'Convertir presencia territorial en acuerdos con intendencias.' },
    ],
    leadershipModel: 'Mandatos rotativos y mesas locales; sus conflictos no se resuelven siempre desde una conducción nacional.',
  },
];

export const AI_STAGES: AICapabilityStage[] = [
  {
    id: 'administrative-automation',
    label: 'Automatización administrativa',
    status: 'official',
    description: 'Sistemas que ordenan expedientes, trámites y asignaciones públicas.',
    questions: ['¿Quién audita los datos?', '¿Qué ocurre cuando un trámite excluye a alguien?'],
  },
  {
    id: 'economic-decision-support',
    label: 'Asistencia para decisiones económicas',
    status: 'official',
    description: 'Modelos que intervienen en precios, reservas, burocracia y planificación.',
    questions: ['¿Qué intereses quedan codificados?', '¿Qué margen conserva la autoridad política?'],
  },
  {
    id: 'labor-transition',
    label: 'Transición laboral automatizada',
    status: 'official',
    description: 'La productividad crece mientras sectores enteros negocian reconversión, capacitación y protección.',
    questions: ['¿Quién paga la reconversión?', '¿Los sindicatos participan antes o después del despido?'],
  },
  {
    id: 'power-concentration',
    label: 'Concentración de capacidad de decisión',
    status: 'alternative',
    description: 'Frontera narrativa de AEG: sistemas con suficiente alcance para convertirse en un actor de poder, sin ser una entidad mágica ni un enemigo externo.',
    questions: ['¿Quién controla la infraestructura?', '¿Qué intereses representa el sistema?', '¿Qué decisiones siguen siendo sociales?'],
  },
];

export const OFFICIAL_ARCHIVE: ArchiveEntry[] = [
  { id: 'official-2027-automation', status: 'official', year: 2027, title: 'La automatización reordena la vida pública', summary: 'La automatización y la inteligencia artificial intervienen en trabajo, precios, comunicación y administración antes de que las instituciones logren absorber el cambio.', source: source(SOURCE_FILES.intro, 'Cronología explícita de la introducción de IA y automatización.'), relatedRegionIds: CANONICAL_REGIONS.map((region) => region.id), relatedActorIds: [], tags: ['ia', 'automatización', 'trabajo', 'administración'] },
  { id: 'official-2029-crisis', status: 'official', year: 2029, title: 'Crisis del sistema político', summary: 'El ciclo posterior a Milei rompe alianzas, enfrenta provincias con el centro y abre una crisis de legitimidad.', source: source(SOURCE_FILES.intro, 'Cronología explícita de la crisis política posterior a Milei.'), relatedRegionIds: CANONICAL_REGIONS.map((region) => region.id), relatedActorIds: ['actor-gobernadora-norte', 'actor-gobernador-sur', 'actor-lider-opositora'], tags: ['crisis', 'federalismo', 'legitimidad'] },
  { id: 'official-2032-reconstruction', status: 'official', year: 2032, title: 'Reconstrucción institucional de la República del Sur', summary: 'La República del Sur es el nombre del sistema de reconstrucción institucional surgido después del colapso político.', source: source(SOURCE_FILES.intro, 'La pantalla de introducción y el calendario de MI MANDATO fijan el año de inicio.'), relatedRegionIds: CANONICAL_REGIONS.map((region) => region.id), relatedActorIds: [], tags: ['república-del-sur', 'reconstrucción', 'inicio'] },
  { id: 'official-ai-layoffs', status: 'official', title: 'La IA deja puestos de trabajo en pausa', summary: 'Una plataforma automatiza tareas administrativas; las empresas celebran productividad y los sindicatos preguntan quién forma a quienes quedan afuera.', source: source(SOURCE_FILES.events, 'Evento ai-layoffs del generador de acontecimientos.'), relatedRegionIds: ['capital-federal', 'sierras-centro'], relatedActorIds: ['actor-lider-sindical'], tags: ['ia', 'empleo', 'sindicatos'] },
  { id: 'official-labor-tripartite', status: 'official', title: 'La transición laboral se negocia en mesa tripartita', summary: 'El canon ya plantea el choque entre cámaras empresarias, sindicatos y gobierno; AEG convierte esa tensión en una disputa organizacional protagonista.', source: source(SOURCE_FILES.decisions, 'Decisión de reforma laboral y convocatoria a mesa tripartita.'), relatedRegionIds: ['sierras-centro', 'capital-federal'], relatedActorIds: ['actor-lider-sindical', 'actor-ministra-economia'], tags: ['trabajo', 'empresas', 'sindicatos', 'negociación'] },
];

export const CANONICAL_WORLD: AEGWorld = {
  universeId: 'republica-del-sur',
  title: 'República del Sur',
  startYear: 2032,
  sourceCommit: CANON_COMMIT,
  regions: CANONICAL_REGIONS,
  parties: CANONICAL_PARTIES,
  actors: CANONICAL_ACTORS,
  laborOrganizations: LABOR_ORGANIZATIONS,
  officialArchive: OFFICIAL_ARCHIVE,
  aiStages: AI_STAGES,
};

const LEGACY_REGION_ALIASES: Record<string, RegionId> = {
  'sierra-industrial': 'sierras-centro',
  'pampa-central': 'pampa-humeda',
  'cuyo-vinicola': 'cuyo-valles',
};

export function normalizeRegionId(sourceId: string): RegionId {
  return LEGACY_REGION_ALIASES[sourceId] ?? (CANONICAL_REGIONS.some((region) => region.id === sourceId) ? sourceId as RegionId : 'capital-federal');
}

export function createAlternativeArchiveEntry(input: {
  runId: string;
  id: string;
  title: string;
  summary: string;
  year?: number;
  relatedRegionIds?: RegionId[];
  relatedActorIds?: string[];
  tags?: string[];
}): AlternativeArchiveEntry {
  return {
    id: input.id,
    status: 'alternative',
    runId: input.runId,
    canonicalImpact: 'does-not-rewrite-official-canon',
    year: input.year,
    title: input.title,
    summary: input.summary,
    relatedRegionIds: input.relatedRegionIds ?? [],
    relatedActorIds: input.relatedActorIds ?? [],
    tags: input.tags ?? [],
  };
}
