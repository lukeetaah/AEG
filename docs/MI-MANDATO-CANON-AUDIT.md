# Auditoría de canon: MI MANDATO → AEG

## Fuente y método

La auditoría se realizó sobre el repositorio público [lukeetaah/mandato](https://github.com/lukeetaah/mandato), commit `b32a6bd992be74a6e21e76b6a73d1b8c45f16e09`, inspeccionando los archivos pedidos:

- `src/engine/constants.ts`
- `src/engine/types.ts`
- `src/engine/actors.ts`
- `src/engine/event-generator.ts`
- `src/engine/simulation.ts`
- `src/engine/decisions.ts`
- `src/engine/provinces.ts`
- `src/engine/headlines.ts`
- `src/engine/scars.ts`
- `src/pages/MandateIntro.tsx`

La capa de AEG guarda la referencia del commit en `src/engine/canon.ts`. El objetivo es que el juego funcione sin instalar ni conectar MI MANDATO, pero que sus IDs, cronología y nombres sigan siendo reconocibles.

## Canon confirmado

El país es la **República del Sur**, una ficción política argentina posterior al gobierno de Milei. La introducción de MI MANDATO fija la secuencia narrativa:

| Año | Hecho heredado |
|---|---|
| 2027 | La automatización y la IA reordenan trabajo, precios, comunicación y administración pública. |
| 2029 | El ciclo posterior a Milei entra en crisis: alianzas partidas, provincias enfrentadas al centro y pérdida de legitimidad. |
| 2032 | La República del Sur aparece como reconstrucción institucional. El calendario de `types.ts` y `simulation.ts` inicia la partida en este año. |

AEG conserva 2032 porque está explícitamente fijado por la fuente auditada; no lo introduce como una cronología nueva.

## Las ocho macro-regiones

La fuente usa ocho territorios jugables en `constants.ts` y la interfaz los presenta como macro-regiones. AEG conserva sus IDs y no los reemplaza por 23 provincias independientes.

| ID canónico | Nombre | Población fuente | Núcleo económico |
|---|---|---:|---|
| `capital-federal` | Distrito Federal Metropolitano | 3.100.000 | servicios, tecnología, comercio, finanzas |
| `pampa-humeda` | Pampa Agrícola Central | 4.900.000 | agricultura, ganadería, industria, agroexportación |
| `sierras-centro` | Sierras del Centro | 3.600.000 | industria, tecnología, turismo, comercio |
| `noroeste-andino` | Noroeste Andino | 1.600.000 | minería, turismo, agricultura, litio y cobre |
| `cuyo-valles` | Cuyo y Valles Secos | 1.900.000 | agricultura, minería, energía, turismo, vino |
| `litoral-subtropical` | Litoral Subtropical | 2.400.000 | agricultura, pesca, turismo, energía |
| `costa-maritima` | Costa Marítima Atlántica | 1.700.000 | turismo, pesca, comercio, astillero |
| `sur-patagonico` | Sur Estepario Patagónico | 850.000 | energía, turismo, pesca, minería |

## Personajes y organizaciones heredados

AEG reutiliza los IDs de actores de `actors.ts`: Elena Santillán, Ignacio Carrizo, Lucía Benítez, Gastón Roldán, Marcelo Lagos, Rubén Toledo, Mariana Mansilla y Arturo Paz Barreto. Sus intereses, roles y relaciones de poder siguen funcionando como continuidad, no como una lista de personajes reemplazables.

También conserva los siete partidos de `constants.ts`: Partido Tradicional, Partido Liberal, Movimiento Federal, Movimiento Popular, Partido Verde, Coalición Tecnológica y Movimiento Conservador.

Los sindicatos ficticios de AEG son una capa nueva, no una sustitución del canon:

- **GPT — Gran Pacto del Trabajo**: central confederada, con Rubén Toledo como puente canónico y corrientes productivistas, confederales y de delegados de base.
- **CST — Central Solidaria de Trabajadores**: central territorial y comunitaria, inspirada en tradiciones de representación laboral autónoma.
- **MTT — Movimiento de Trabajadores Territoriales**: movimiento de base para cooperativas, cuidados, vivienda y empleo informal.

Se mantienen los IDs sindicales existentes (`union-transporte`, `union-comercio`, `union-industria`, `union-metalurgica`, `union-petrolera`, `union-pesca`, `union-rural`, `union-gastronomica`, `union-minera`). Las organizaciones nuevas los agrupan o los disputan; no se presentan como identidades oficiales reales.

## IA y conflicto narrativo

El canon ya contiene una progresión no mágica: `event-generator.ts` incluye el acontecimiento `ai-layoffs`, donde una plataforma automatiza tareas administrativas y los sindicatos preguntan quién capacita a quienes quedan afuera. `decisions.ts` agrega tensiones entre cámaras empresarias, sindicatos y gobierno en torno a la reforma laboral.

AEG organiza esa continuidad en cuatro estados:

1. Automatización administrativa — oficial.
2. Asistencia para decisiones económicas — oficial.
3. Transición laboral automatizada — oficial.
4. Concentración de capacidad de decisión — frontera alternativa que AEG explora.

El cuarto estado no afirma que la IA sea malvada ni consciente. La pregunta es institucional: quién controla la infraestructura, qué intereses quedan codificados y qué margen de decisión conserva la sociedad.

## Memoria y archivo

`types.ts` define `GameEvent`, `Decision`, `HeadlineIssue`, `NationalScar`, `PersistentConsequence`, `LogEntry` y `GameState`. `scars.ts` convierte crisis económicas, conflictos sociales y decisiones acumuladas en memoria de largo plazo. `headlines.ts` vuelve esa memoria pública. `event-generator.ts` y `decisions.ts` producen bifurcaciones.

AEG traduce ese sistema al **Archivo de la República del Sur**:

- `official`: hechos heredados y verificables del universo.
- `alternative`: acontecimientos nacidos dentro de un run de AEG.

Cada historia alternativa conserva `runId` y `canonicalImpact: does-not-rewrite-official-canon`. Así una partida puede crear una huelga, una alianza provincial o una captura de infraestructura algorítmica sin convertirla en la historia oficial de MI MANDATO.

## Inconsistencias heredadas encapsuladas

La fuente tiene referencias territoriales de distintas iteraciones:

- `constants.ts` define `sierras-centro`, `pampa-humeda` y `cuyo-valles`.
- `actors.ts` todavía referencia `sierra-industrial` y `pampa-central` para algunos actores.
- `provinces.ts` contiene además `cuyo-vinicola` en una condición de simulación.

AEG no duplica regiones para resolver esto. `normalizeRegionId()` traduce los aliases heredados a los IDs canónicos de `constants.ts`, y cada actor conserva `sourceRegionId` para que la procedencia quede visible. Esta normalización es una capa de compatibilidad, no un cambio de historia.

## Reglas para futuras mecánicas

1. No introducir otra Argentina, otro nombre de país ni otra cronología.
2. No crear una división territorial de 23 provincias para reemplazar las ocho macro-regiones.
3. Reutilizar actores canónicos por ID cuando la mecánica los necesite.
4. Las organizaciones laborales nuevas deben tener intereses y corrientes internas diferenciados; no deben ser caricaturas de corrupción ni bloques idealizados.
5. La IA debe avanzar desde las capacidades ya documentadas y permanecer sujeta a actores, instituciones y conflictos humanos.
6. Todo acontecimiento generado por AEG se registra como historia alternativa hasta que exista una decisión explícita de integración entre ambos proyectos.
7. La persistencia debe compartir esquemas y referencias, no acoplar las aplicaciones en tiempo de ejecución.
