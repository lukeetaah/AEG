import { CANONICAL_ACTORS, CANONICAL_REGIONS, LABOR_ORGANIZATIONS, createAlternativeArchiveEntry } from './canon';
import type { ArchiveEntry, RegionId } from './types';

export type GamePhase = 'ready' | 'choice' | 'resolved';

export interface BoardChoice {
  id: string;
  label: string;
  consequence: string;
  deltas: Partial<Record<'influence' | 'mobilization' | 'stability' | 'trust', number>>;
  explanation: string;
}

export interface BoardScene {
  id: string;
  regionId: RegionId;
  eyebrow: string;
  title: string;
  hook: string;
  detail: string;
  actorId?: string;
  organizationId?: string;
  choices: BoardChoice[];
}

export interface BoardHistoryItem {
  turn: number;
  regionId: RegionId;
  title: string;
  result: string;
}

export interface BoardState {
  phase: GamePhase;
  position: number;
  turn: number;
  dice: number | null;
  influence: number;
  mobilization: number;
  stability: number;
  trust: number;
  sceneId: string | null;
  lastChoiceId: string | null;
  history: BoardHistoryItem[];
  alternativeArchive: ArchiveEntry[];
}

const actorName = (id: string) => {
  const actor = CANONICAL_ACTORS.find((candidate) => candidate.id === id);
  return actor ? `${actor.name} ${actor.surname}` : 'la mesa federal';
};

const organizationName = (id: string) => LABOR_ORGANIZATIONS.find((organization) => organization.id === id)?.name ?? 'las organizaciones de base';

export const BOARD_SCENES: BoardScene[] = [
  {
    id: 'capital-public-data', regionId: 'capital-federal', eyebrow: 'DISTRITO FEDERAL METROPOLITANO', title: 'La planilla que decide por todos',
    hook: 'Una licitación automatizada está ordenando compras públicas antes de que llegue el expediente humano.',
    detail: `Marcelo Lagos pide una auditoría. ${actorName('actor-ministra-economia')} advierte que frenar el sistema también tiene costo.`, actorId: 'actor-presidente-banco-central',
    choices: [
      { id: 'open-model', label: 'Abrir el modelo y sus datos', consequence: 'La decisión queda a la vista.', deltas: { trust: 3, stability: -1, influence: 1 }, explanation: 'Aprendés la primera regla: la información también es territorio.' },
      { id: 'keep-speed', label: 'Dejarlo correr por velocidad', consequence: 'La administración gana tiempo.', deltas: { stability: 2, trust: -2 }, explanation: 'La eficiencia resuelve hoy; la opacidad guarda memoria.' },
    ],
  },
  {
    id: 'pampa-export-node', regionId: 'pampa-humeda', eyebrow: 'PAMPA AGRÍCOLA CENTRAL', title: 'El puerto tiene su propio calendario',
    hook: 'La cosecha está lista, pero el corredor de exportación prioriza los contratos que mejor pagan.',
    detail: `${actorName('actor-empresario-influyente')} pide libertad de operación. Las cooperativas reclaman que la mesa no cierre sin ellas.`, actorId: 'actor-empresario-influyente',
    choices: [
      { id: 'federal-table', label: 'Convocar una mesa con cooperativas', consequence: 'Nadie sale con todo lo que quería.', deltas: { mobilization: 2, influence: 2, stability: -1 }, explanation: 'El poder territorial se construye haciendo que otros necesiten tu firma.' },
      { id: 'export-fast', label: 'Priorizar la salida rápida', consequence: 'El puerto respira y el interior espera.', deltas: { stability: 2, trust: -2 }, explanation: 'El tablero no mide solo dinero: también mide quién queda afuera.' },
    ],
  },
  {
    id: 'sierras-reconversion', regionId: 'sierras-centro', eyebrow: 'SIERRAS DEL CENTRO', title: 'La fábrica cambia de manos invisibles',
    hook: 'Una planta metalmecánica puede producir más con menos turnos. Los delegados llegan antes que el comunicado.',
    detail: `${organizationName('gpt')} pide controlar la reconversión. ${actorName('actor-lider-sindical')} no quiere que la capacitación sea una promesa de prensa.`, actorId: 'actor-lider-sindical', organizationId: 'gpt',
    choices: [
      { id: 'union-audit', label: 'Dar a los gremios una silla real', consequence: 'La transición empieza más lenta y más acompañada.', deltas: { mobilization: 3, trust: 2, stability: -1 }, explanation: 'Los sindicatos no son un botón de protesta: tienen intereses, memoria y capacidad productiva.' },
      { id: 'company-plan', label: 'Dejar el plan en manos de la empresa', consequence: 'La inversión llega primero.', deltas: { stability: 2, influence: -1, trust: -2 }, explanation: 'Una decisión rápida puede convertirte en árbitro de un conflicto que todavía no terminó.' },
    ],
  },
  {
    id: 'north-lithium', regionId: 'noroeste-andino', eyebrow: 'NOROESTE ANDINO', title: 'El salar no firma solo',
    hook: 'Una empresa ofrece extraer litio en tiempo récord. Las comunidades piden condiciones antes de hablar de cifras.',
    detail: `${actorName('actor-gobernadora-norte')} necesita infraestructura y autonomía. El contrato promete inversión, pero deja preguntas sobre agua y control.`, actorId: 'actor-gobernadora-norte',
    choices: [
      { id: 'community-veto', label: 'Exigir acuerdo territorial previo', consequence: 'El contrato demora; el mandato local gana peso.', deltas: { trust: 3, mobilization: 2, stability: -2 }, explanation: 'Cada región tiene recursos, pero también una forma propia de decir que no.' },
      { id: 'sign-fast', label: 'Firmar con cláusula de crecimiento', consequence: 'La inversión se anuncia esta misma semana.', deltas: { stability: 3, trust: -3, influence: 1 }, explanation: 'El centro puede anunciar una obra; la región decide si la siente como propia.' },
    ],
  },
  {
    id: 'cuyo-water', regionId: 'cuyo-valles', eyebrow: 'CUYO Y VALLES SECOS', title: 'El agua se reparte en silencio',
    hook: 'Una temporada seca obliga a elegir entre bodegas, pueblos y parques solares.',
    detail: 'El expediente técnico llega con tres mapas distintos. Nadie discute que falta agua; discuten quién tiene prioridad.',
    choices: [
      { id: 'water-assembly', label: 'Hacer público el reparto', consequence: 'La pelea se vuelve visible y negociable.', deltas: { trust: 3, influence: 1, stability: -1 }, explanation: 'Un tablero claro no elimina el conflicto: permite saber quién está jugando.' },
      { id: 'technical-order', label: 'Resolverlo por criterio técnico', consequence: 'La red se mantiene estable por ahora.', deltas: { stability: 2, trust: -2 }, explanation: 'La técnica también toma partido cuando define qué urgencia cuenta.' },
    ],
  },
  {
    id: 'litoral-energy', regionId: 'litoral-subtropical', eyebrow: 'LITORAL SUBTROPICAL', title: 'La represa pide una voz',
    hook: 'Una falla de mantenimiento deja barrios sin luz y una cadena de mensajes cruzados.',
    detail: 'Los municipios reclaman fondos. Los trabajadores dicen que el problema estaba anunciado. La provincia quiere manejar la respuesta.',
    choices: [
      { id: 'local-control', label: 'Entregar recursos con control local', consequence: 'La respuesta gana velocidad y pierde uniformidad.', deltas: { mobilization: 2, influence: 2, stability: -1 }, explanation: 'El federalismo no es una etiqueta: es decidir quién puede actuar sin pedir permiso.' },
      { id: 'central-command', label: 'Centralizar el operativo', consequence: 'Una sola orden evita cinco versiones.', deltas: { stability: 2, trust: -1, influence: 1 }, explanation: 'Coordinar rápido puede ordenar el país y achicar el espacio de otros actores.' },
    ],
  },
  {
    id: 'coast-fishing', regionId: 'costa-maritima', eyebrow: 'COSTA MARÍTIMA ATLÁNTICA', title: 'La temporada tiene dueños',
    hook: 'La pesca industrial pide continuidad; los puertos chicos quieren que el recurso no se vaya sin dejar trabajo.',
    detail: 'El conflicto parece económico hasta que una asamblea decide cortar el acceso al muelle.',
    choices: [
      { id: 'port-quotas', label: 'Reservar cuotas para puertos locales', consequence: 'La cadena se fragmenta, pero la costa participa.', deltas: { trust: 2, mobilization: 2, stability: -1 }, explanation: 'Las mayorías territoriales se construyen con beneficios concretos, no con discursos.' },
      { id: 'large-fleet', label: 'Priorizar la flota de mayor capacidad', consequence: 'Suben las exportaciones y baja la paciencia local.', deltas: { stability: 2, trust: -3 }, explanation: 'El crecimiento puede ser una alianza poderosa y una herida pública al mismo tiempo.' },
    ],
  },
  {
    id: 'south-energy', regionId: 'sur-patagonico', eyebrow: 'SUR ESTEPARIO PATAGÓNICO', title: 'La energía se negocia con viento',
    hook: 'Una ampliación energética ofrece regalías y puestos, pero deja al gobernador con menos control sobre el nodo.',
    detail: `${actorName('actor-gobernador-sur')} exige autonomía. La capital mira reservas; el territorio mira el contrato.`, actorId: 'actor-gobernador-sur',
    choices: [
      { id: 'royalties-share', label: 'Compartir regalías y control', consequence: 'La región acepta, pero pide resultados medibles.', deltas: { influence: 3, trust: 2, stability: -1 }, explanation: 'El poder territorial no se conquista: se intercambia por algo que la otra parte pueda mostrar.' },
      { id: 'national-node', label: 'Reservar el nodo para la Nación', consequence: 'El centro conserva la llave estratégica.', deltas: { stability: 3, trust: -3, influence: -1 }, explanation: 'Una llave centralizada abre rápido; también hace que todos miren quién la tiene.' },
    ],
  },
];

export const INITIAL_BOARD_STATE: BoardState = {
  phase: 'ready', position: 0, turn: 1, dice: null,
  influence: 4, mobilization: 4, stability: 5, trust: 5,
  sceneId: null, lastChoiceId: null, history: [], alternativeArchive: [],
};

export function sceneForPosition(position: number): BoardScene {
  return BOARD_SCENES[position % BOARD_SCENES.length];
}

export function rollBoard(state: BoardState, result: number): BoardState {
  const nextPosition = (state.position + result) % CANONICAL_REGIONS.length;
  return { ...state, phase: 'choice', dice: result, position: nextPosition, sceneId: sceneForPosition(nextPosition).id, lastChoiceId: null };
}

export function resolveBoardChoice(state: BoardState, scene: BoardScene, choice: BoardChoice): BoardState {
  const delta = (key: keyof BoardChoice['deltas']) => choice.deltas[key] ?? 0;
  const nextValues = {
    influence: Math.max(0, state.influence + delta('influence')),
    mobilization: Math.max(0, state.mobilization + delta('mobilization')),
    stability: Math.max(0, state.stability + delta('stability')),
    trust: Math.max(0, state.trust + delta('trust')),
  };
  const archiveEntry = createAlternativeArchiveEntry({
    runId: 'local-demo-run', id: `aeg-${scene.id}-${state.turn}`, title: scene.title,
    summary: `${choice.consequence} ${choice.explanation}`, year: 2032,
    relatedRegionIds: [scene.regionId], relatedActorIds: scene.actorId ? [scene.actorId] : [], tags: ['partida', scene.regionId, choice.id],
  });
  return {
    ...state, ...nextValues, phase: 'resolved', lastChoiceId: choice.id,
    history: [{ turn: state.turn, regionId: scene.regionId, title: scene.title, result: choice.consequence }, ...state.history].slice(0, 5),
    alternativeArchive: [archiveEntry, ...state.alternativeArchive],
  };
}

export function nextBoardTurn(state: BoardState): BoardState {
  return { ...state, phase: 'ready', turn: state.turn + 1, dice: null, sceneId: null, lastChoiceId: null };
}
