import { useMemo, useState } from 'react';
import { CANONICAL_WORLD } from './engine/canon';
import { BOARD_SCENES, INITIAL_BOARD_STATE, nextBoardTurn, rollBoard, resolveBoardChoice, sceneForPosition, type BoardState } from './engine/game';
import type { CanonStatus, LaborOrganization } from './engine/types';

type View = 'play' | 'archive' | 'organizations' | 'actors';

const statusLabel: Record<CanonStatus, string> = { official: 'Canon', alternative: 'Tu partida' };
const nodePositions = [
  { left: '50%', top: '7%' }, { left: '78%', top: '18%' }, { left: '91%', top: '49%' }, { left: '77%', top: '80%' },
  { left: '50%', top: '92%' }, { left: '22%', top: '80%' }, { left: '9%', top: '49%' }, { left: '22%', top: '18%' },
];

function App() {
  const [view, setView] = useState<View>('play');
  const [game, setGame] = useState<BoardState>(INITIAL_BOARD_STATE);
  const [selectedOrganization, setSelectedOrganization] = useState<LaborOrganization>(CANONICAL_WORLD.laborOrganizations[0]);
  const scene = useMemo(() => game.sceneId ? BOARD_SCENES.find((candidate) => candidate.id === game.sceneId) ?? sceneForPosition(game.position) : sceneForPosition(game.position), [game.sceneId, game.position]);

  const play = (result: number) => setGame((current) => rollBoard(current, result));
  const choose = (choiceId: string) => {
    const choice = scene.choices.find((candidate) => candidate.id === choiceId);
    if (choice) setGame((current) => resolveBoardChoice(current, scene, choice));
  };

  return <main className="app-shell">
    <header className="game-header">
      <div><div className="brand-mark">AEG <span>· archivo estratégico de gobierno</span></div><h1>La República se juega en el territorio.</h1></div>
      <div className="header-meta"><span>República del Sur</span><strong>Turno {game.turn}</strong><small>2032 · partida local</small></div>
    </header>
    <nav className="game-nav" aria-label="Navegación del juego">
      {([['play', 'Mesa'], ['archive', 'Memoria'], ['organizations', 'Fuerzas'], ['actors', 'Nombres']] as Array<[View, string]>).map(([id, label]) => <button key={id} className={view === id ? 'nav-button active' : 'nav-button'} onClick={() => setView(id)}>{label}</button>)}
    </nav>
    {view === 'play' && <GameTable game={game} scene={scene} onRoll={play} onChoose={choose} onNext={() => setGame((current) => nextBoardTurn(current))} />}
    {view === 'archive' && <ArchiveView game={game} />}
    {view === 'organizations' && <OrganizationsView selected={selectedOrganization} onSelect={setSelectedOrganization} />}
    {view === 'actors' && <ActorsView />}
  </main>;
}

function GameTable({ game, scene, onRoll, onChoose, onNext }: { game: BoardState; scene: typeof BOARD_SCENES[number]; onRoll: (result: number) => void; onChoose: (choiceId: string) => void; onNext: () => void }) {
  const currentRegion = CANONICAL_WORLD.regions.find((region) => region.id === scene.regionId)!;
  const activeChoice = scene.choices.find((choice) => choice.id === game.lastChoiceId);
  return <section className="table-layout">
    <div className="board-column">
      <div className="board-intro"><div><span className="section-kicker">LA MESA · UNA TIRADA, UNA PRESIÓN</span><h2>No necesitás saberlo todo para empezar.</h2><p>Mové tu ficha. Caé en una región. Leé lo que está pasando y elegí a quién darle margen.</p></div><div className="rule-chip"><span>REGLA 01</span><strong>Tirá → mové → decidí</strong></div></div>
      <div className="board-surface">
        <div className="board-thread thread-one" /><div className="board-thread thread-two" />
        <div className="board-center"><span className="center-label">CONTROL EN DISPUTA</span><strong>{Math.round((game.influence + game.stability + game.trust) / 3)}</strong><small>poder de mesa</small><div className="center-mini"><span>{game.history.length} decisiones</span><span>{game.alternativeArchive.length} huellas</span></div></div>
        {CANONICAL_WORLD.regions.map((region, index) => <div className={index === game.position ? 'board-node active' : 'board-node'} key={region.id} style={nodePositions[index]}><span className="node-number">{String(index + 1).padStart(2, '0')}</span><strong>{region.name}</strong><small>{region.industries[0]}</small>{index === game.position && <span className="player-piece" aria-label="Tu ficha" />}</div>)}
        <div className="turn-stamp">RDS / {String(game.turn).padStart(2, '0')}</div>
      </div>
      <div className="last-moves">{game.history.length === 0 ? <span>La mesa está en silencio. Tu primera tirada la pone en movimiento.</span> : game.history.slice(0, 3).map((item) => <span key={`${item.turn}-${item.title}`}><b>T{item.turn}</b> {item.result}</span>)}</div>
    </div>
    <aside className="decision-column">
      <Stats game={game} />
      <div className="turn-card">
        {game.phase === 'ready' && <ReadyPanel onRoll={() => onRoll(Math.floor(Math.random() * 6) + 1)} />}
        {game.phase === 'choice' && <ScenePanel scene={scene} regionName={currentRegion.name} dice={game.dice} onChoose={onChoose} />}
        {game.phase === 'resolved' && activeChoice && <ResolvedPanel scene={scene} choice={activeChoice} onNext={onNext} />}
      </div>
      <div className="learn-card"><span className="section-kicker">SE EXPLICA JUGANDO</span><p>{game.history.length === 0 ? 'Cada casilla revela una capa del país. La explicación aparece cuando la necesitás, no antes.' : scene.choices.find((choice) => choice.id === game.lastChoiceId)?.explanation ?? 'Cada decisión deja una huella en el Archivo de la República del Sur.'}</p></div>
    </aside>
  </section>;
}

function Stats({ game }: { game: BoardState }) {
  return <div className="stats-grid">{([['influence', 'INFLUENCIA', game.influence], ['mobilization', 'CALLE', game.mobilization], ['stability', 'ESTABILIDAD', game.stability], ['trust', 'CONFIANZA', game.trust]] as Array<[string, string, number]>).map(([key, label, value]) => <div className={`stat-card stat-${key}`} key={key}><span>{label}</span><strong>{value}</strong><div className="stat-bar"><i style={{ width: `${Math.min(100, value * 10)}%` }} /></div></div>)}</div>;
}

function ReadyPanel({ onRoll }: { onRoll: () => void }) {
  return <div className="ready-panel"><div className="panel-eyebrow">TU TURNO</div><h2>¿Dónde se abre la próxima discusión?</h2><p>El dado no decide por vos. Solo decide qué región te obliga a mirar primero.</p><DiceFace value={null} /><button className="roll-button" onClick={onRoll}>Tirar el dado <span>↗</span></button><small>Una tirada mueve la ficha por las ocho macro-regiones.</small></div>;
}

function ScenePanel({ scene, regionName, dice, onChoose }: { scene: typeof BOARD_SCENES[number]; regionName: string; dice: number | null; onChoose: (choiceId: string) => void }) {
  return <div className="scene-panel"><div className="scene-top"><div><div className="panel-eyebrow">ATERRIZASTE EN · {regionName}</div><small className="scene-eyebrow">{scene.eyebrow}</small></div><DiceFace value={dice} /></div><h2>{scene.title}</h2><p className="scene-hook">{scene.hook}</p><p className="scene-detail">{scene.detail}</p><div className="choice-list">{scene.choices.map((choice, index) => <button className="choice-button" onClick={() => onChoose(choice.id)} key={choice.id}><span className="choice-number">0{index + 1}</span><span><strong>{choice.label}</strong><small>{choice.consequence}</small></span><b>→</b></button>)}</div></div>;
}

function ResolvedPanel({ scene, choice, onNext }: { scene: typeof BOARD_SCENES[number]; choice: typeof scene.choices[number]; onNext: () => void }) {
  return <div className="resolved-panel"><div className="panel-eyebrow">HUELLA GUARDADA · TURNO RESUELTO</div><h2>{choice.consequence}</h2><p>{choice.explanation}</p><div className="result-line"><span>La mesa registra</span><strong>{scene.title}</strong></div><button className="roll-button" onClick={onNext}>Seguir jugando <span>→</span></button></div>;
}

function DiceFace({ value }: { value: number | null }) {
  return <div className="dice-face" aria-label={value ? `Dado: ${value}` : 'Dado listo'}>{value ? <span className={`pip-count pips-${value}`}>{Array.from({ length: value }, (_, index) => <i key={index} />)}</span> : <span className="dice-question">?</span>}</div>;
}

function ArchiveView({ game }: { game: BoardState }) {
  const entries = [...CANONICAL_WORLD.officialArchive, ...game.alternativeArchive];
  return <section className="secondary-view"><div className="view-heading"><div><span className="section-kicker">MEMORIA EN DOS CAPAS</span><h2>Lo que el país recuerda.</h2><p>El canon oficial no se mezcla con las decisiones de esta partida. La historia alternativa se acumula abajo, con tus huellas.</p></div><span className="feature-badge">{game.alternativeArchive.length} huellas de esta partida</span></div><div className="archive-feed">{entries.map((entry) => <article className={entry.status === 'alternative' ? 'feed-card alternative-card' : 'feed-card'} key={entry.id}><div className="feed-meta"><span>{statusLabel[entry.status]}</span><time>{entry.year ?? 'sin fecha canónica'}</time></div><h3>{entry.title}</h3><p>{entry.summary}</p></article>)}</div></section>;
}

function OrganizationsView({ selected, onSelect }: { selected: LaborOrganization; onSelect: (organization: LaborOrganization) => void }) {
  return <section className="secondary-view"><div className="view-heading"><div><span className="section-kicker">FUERZAS PROTAGONISTAS</span><h2>El trabajo organiza poder.</h2><p>Las organizaciones aparecen en la mesa cuando sus intereses chocan. Sus diferencias importan más que una etiqueta única.</p></div></div><div className="org-layout"><div className="org-list">{CANONICAL_WORLD.laborOrganizations.map((organization) => <button key={organization.id} className={organization.id === selected.id ? 'org-item selected' : 'org-item'} onClick={() => onSelect(organization)}><span>{organization.acronym}</span><div><strong>{organization.name}</strong><small>{organization.kind === 'central' ? 'Central de trabajadores' : 'Movimiento territorial'}</small></div><b>→</b></button>)}</div><article className="org-detail"><div className="org-detail-head"><span className="org-acronym">{selected.acronym}</span><div><div className="section-kicker">{selected.kind.replace('-', ' ').toUpperCase()}</div><h2>{selected.name}</h2></div></div><p className="org-inspiration">{selected.inspiration}</p><h3>Qué quiere</h3><p>{selected.objective}</p><h3>Sus corrientes</h3><div className="current-list">{selected.currents.map((current) => <div key={current.id}><strong>{current.name}</strong><span>{current.priority}</span></div>)}</div><h3>Intereses</h3><div className="tag-row">{selected.interests.map((interest) => <span className="tag" key={interest}>{interest}</span>)}</div></article></div></section>;
}

function ActorsView() {
  return <section className="secondary-view"><div className="view-heading"><div><span className="section-kicker">NOMBRES CON MEMORIA</span><h2>Los actores ya estaban ahí.</h2><p>AEG los hace aparecer desde otro ángulo: no como figuritas de menú, sino como personas con intereses que pueden inclinar una tirada.</p></div></div><div className="actor-grid">{CANONICAL_WORLD.actors.map((actor) => <article className="actor-card" key={actor.id}><div className="actor-top"><span className="actor-role">{actor.role}</span><span className="actor-influence">{actor.influence} influencia</span></div><h3>{actor.name} {actor.surname}</h3><p>{actor.objective}</p><div className="actor-foot"><span>{CANONICAL_WORLD.regions.find((region) => region.id === actor.regionId)?.name}</span><span>{actor.partyId ?? 'independiente'}</span></div></article>)}</div></section>;
}

export default App;
