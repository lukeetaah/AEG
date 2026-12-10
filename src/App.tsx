import { useMemo, useState } from 'react';
import { CANONICAL_WORLD } from './engine/canon';
import type { CanonStatus, LaborOrganization } from './engine/types';

type View = 'archive' | 'territory' | 'organizations' | 'actors';

const statusLabel: Record<CanonStatus, string> = {
  official: 'Historia oficial',
  alternative: 'Historia alternativa',
};

function App() {
  const [view, setView] = useState<View>('archive');
  const [selectedOrganization, setSelectedOrganization] = useState<LaborOrganization>(CANONICAL_WORLD.laborOrganizations[0]);
  const population = useMemo(() => CANONICAL_WORLD.regions.reduce((total, region) => total + region.population, 0), []);

  return (
    <main className="app-shell">
      <header className="masthead">
        <div className="eyebrow">AEG · EXPANSIÓN ORGANIZACIONAL</div>
        <div className="masthead-row">
          <div>
            <h1>Archivo de la República del Sur</h1>
            <p className="lead">Disputa territorial, sindical y tecnológica dentro del mismo universo de MI MANDATO.</p>
          </div>
          <div className="canon-seal">
            <span>CANON COMPARTIDO</span>
            <strong>{CANONICAL_WORLD.title}</strong>
            <small>Inicio auditado: {CANONICAL_WORLD.startYear}</small>
          </div>
        </div>
      </header>

      <section className="warning-strip">
        <strong>Regla de continuidad:</strong> AEG agrega historias de disputa; no reescribe la historia oficial de MI MANDATO ni reemplaza sus ocho macro-regiones.
      </section>

      <nav className="nav-tabs" aria-label="Secciones del archivo">
        {([
          ['archive', 'Archivo'],
          ['territory', 'Territorio'],
          ['organizations', 'Organizaciones'],
          ['actors', 'Actores'],
        ] as Array<[View, string]>).map(([id, label]) => (
          <button className={view === id ? 'tab active' : 'tab'} key={id} onClick={() => setView(id)}>{label}</button>
        ))}
      </nav>

      {view === 'archive' && (
        <section className="content-grid">
          <div className="panel intro-panel">
            <div className="section-kicker">01 · CONTINUIDAD DOCUMENTAL</div>
            <h2>Dos capas de memoria, una sola República</h2>
            <p>El archivo oficial contiene hechos heredados del canon. Las decisiones de cada partida se registran como historia alternativa, con sus propias consecuencias, sin convertirse en acontecimientos canónicos de MI MANDATO.</p>
            <div className="archive-rule"><span>OFICIAL</span><span>↔</span><span>ALTERNATIVA POR PARTIDA</span></div>
          </div>
          <div className="panel timeline-panel">
            <div className="section-kicker">02 · CRONOLOGÍA VERIFICADA</div>
            {CANONICAL_WORLD.officialArchive.slice(0, 3).map((entry) => <ArchiveCard key={entry.id} title={entry.title} summary={entry.summary} year={entry.year} status={entry.status} />)}
          </div>
          <div className="panel ai-panel">
            <div className="section-kicker">03 · IA COMO CAPACIDAD DE PODER</div>
            <h2>La frontera no es una invasión: es el control</h2>
            <p>El canon ya ubica la automatización en el trabajo, los precios, la información y la administración. AEG explora el momento en que esa capacidad concentra decisiones y obliga a sindicatos, provincias, empresas y gobierno a disputar quién la controla.</p>
            <div className="stage-list">{CANONICAL_WORLD.aiStages.map((stage, index) => <div className="stage" key={stage.id}><span className="stage-number">0{index + 1}</span><div><strong>{stage.label}</strong><small className={stage.status}>{statusLabel[stage.status]}</small><p>{stage.description}</p></div></div>)}</div>
          </div>
          <div className="panel source-panel">
            <div className="section-kicker">FUENTE DE AUDITORÍA</div>
            <p>Repositorio: <a href="https://github.com/lukeetaah/mandato" target="_blank" rel="noreferrer">lukeetaah/mandato</a></p>
            <p className="mono">commit {CANONICAL_WORLD.sourceCommit.slice(0, 12)}</p>
            <p className="muted">La auditoría completa y los alias de compatibilidad están documentados en <code>docs/MI-MANDATO-CANON-AUDIT.md</code>.</p>
          </div>
        </section>
      )}

      {view === 'territory' && <TerritoryView population={population} />}
      {view === 'organizations' && <OrganizationsView selected={selectedOrganization} onSelect={setSelectedOrganization} />}
      {view === 'actors' && <ActorsView />}
    </main>
  );
}

function ArchiveCard(entry: { title: string; summary: string; year?: number; status: CanonStatus }) {
  return <article className="archive-card"><div className="archive-meta"><span className={entry.status}>{statusLabel[entry.status]}</span><time>{entry.year ?? 'canon'}</time></div><h3>{entry.title}</h3><p>{entry.summary}</p></article>;
}

function TerritoryView({ population }: { population: number }) {
  return <section className="territory-view"><div className="panel territory-heading"><div><div className="section-kicker">MAPA DE PODER · 08 MACRO-REGIONES</div><h2>El territorio no es decorado</h2><p>AEG disputa nodos, recursos, capacidad de movilización y autonomía dentro de las mismas macro-regiones ya definidas por MI MANDATO.</p></div><div className="territory-total"><strong>{(population / 1_000_000).toFixed(1)}M</strong><span>habitantes del tablero</span></div></div><div className="region-grid">{CANONICAL_WORLD.regions.map((region) => <article className="region-card" key={region.id}><div className="region-card-top"><span className="region-id">{region.id}</span><span className={region.socialMood >= 0 ? 'mood positive' : 'mood tense'}>{region.socialMood >= 0 ? 'expectativa' : 'tensión'}</span></div><h3>{region.name}</h3><p>{region.culture}</p><div className="region-stats"><span><b>{(region.population / 1_000_000).toFixed(1)}M</b> población</span><span><b>{region.industries.length}</b> sectores</span></div><div className="tag-row">{region.resources.map((resource) => <span className="tag" key={resource}>{resource}</span>)}</div></article>)}</div></section>;
}

function OrganizationsView({ selected, onSelect }: { selected: LaborOrganization; onSelect: (organization: LaborOrganization) => void }) {
  return <section className="organizations-view"><div className="panel territory-heading"><div><div className="section-kicker">FUERZAS PROTAGONISTAS</div><h2>El trabajo organiza poder</h2><p>Las organizaciones son ficticias y reconocibles por su inspiración, pero no son copias visuales ni identidades oficiales. Cada una combina movilización, negociación, intereses sectoriales y conflictos internos.</p></div><span className="feature-badge">3 organizaciones iniciales</span></div><div className="org-layout"><div className="org-list">{CANONICAL_WORLD.laborOrganizations.map((organization) => <button key={organization.id} className={organization.id === selected.id ? 'org-item selected' : 'org-item'} onClick={() => onSelect(organization)}><span>{organization.acronym}</span><div><strong>{organization.name}</strong><small>{organization.kind === 'central' ? 'Central de trabajadores' : 'Movimiento territorial'}</small></div><b>→</b></button>)}</div><article className="panel org-detail"><div className="org-detail-head"><span className="org-acronym">{selected.acronym}</span><div><div className="section-kicker">{selected.kind.replace('-', ' ').toUpperCase()}</div><h2>{selected.name}</h2></div></div><p className="org-inspiration">{selected.inspiration}</p><h3>Objetivo de poder</h3><p>{selected.objective}</p><h3>Corrientes internas</h3><div className="current-list">{selected.currents.map((current) => <div key={current.id}><strong>{current.name}</strong><span>{current.priority}</span></div>)}</div><h3>Intereses en juego</h3><div className="tag-row">{selected.interests.map((interest) => <span className="tag" key={interest}>{interest}</span>)}</div><div className="leadership-note"><strong>Modelo de conducción</strong><p>{selected.leadershipModel}</p></div></article></div></section>;
}

function ActorsView() {
  return <section className="actors-view"><div className="panel territory-heading"><div><div className="section-kicker">CONTINUIDAD DE PERSONAJES</div><h2>Los nombres tienen memoria</h2><p>AEG reutiliza los actores ya definidos cuando su rol corresponde. Las referencias territoriales heredadas se normalizan, no se duplican.</p></div><span className="feature-badge">{CANONICAL_WORLD.actors.length} actores auditados</span></div><div className="actor-grid">{CANONICAL_WORLD.actors.map((actor) => <article className="actor-card" key={actor.id}><div className="actor-top"><span className="actor-role">{actor.role}</span><span className="actor-influence">{actor.influence} influencia</span></div><h3>{actor.name} {actor.surname}</h3><p className="actor-objective">{actor.objective}</p><div className="actor-foot"><span>{CANONICAL_WORLD.regions.find((region) => region.id === actor.regionId)?.name}</span><span>{actor.partyId ?? 'independiente'}</span></div><small>{actor.continuityNote}</small></article>)}</div></section>;
}

export default App;
