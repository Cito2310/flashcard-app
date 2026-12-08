# App de Flashcard para exámenes

Es una app básica destinada a usar flashcards para estudiar para exámenes

## Modelos de datos

### Deck

```typescript
interface Deck {
  _id: string
  subject: string   // ej. "Algebra y Geometria Analitica"
  unit: string      // ej. "Unidad 1 - Conjunto Numerico"
  type: "theory" | "practice" // solo para filtrar
}
```

### Card

```typescript
interface Card {
  _id: string
  deckId: string
  front: string     // admite LaTeX e imagen
  back: string      // admite LaTeX e imagen
  type: "basic" | "proof" | "exercise"
}
```

### Exam

```typescript
interface Exam {
  _id: string
  name: string          // ej. "Primer parcial - Algebra"
  deckIds: string[]     // mazos que entran en el examen
  examDate: Date        // día del examen; se usa para mostrar cuántos días faltan
  status: "active" | "finished"
}
```

### Session

```typescript
interface Session {
  _id: string
  examId: string
  index: number         // 1, 2, 3...
  startedAt: Date
  finishedAt?: Date   // vacío mientras la sesión está en curso
  cardsReviewed: number
}
```

### ExamProgress

```typescript
interface ExamProgress {
  _id: string
  examId: string
  cardId: string
  introducedSession?: number // sesión en que se vio por primera vez
  step: number               // escalón en la escala de intervalos
  dueSession: number         // sesión en que vuelve a aparecer (0 = todavía no introducida)
  timesSeen: number          // veces vista
  lapses: number             // veces fallada
  weak: boolean              // true = débil
}
```

### Review

```typescript
type Rating = "again" | "hard" | "good" | "easy"

interface Review {
  _id: string
  examId: string
  cardId: string
  sessionId: string
  rating: Rating
  reviewAt: Date
  msTaken: number       // tiempo de respuesta en milisegundos
}
```

## Modelos en memoria

### CurrentSession

La sesión en curso: qué tarjetas tocan, en qué orden y en cuál vas.

```typescript
interface QueueItem {
  cardId: string
  reason: "due" | "new" | "test" | "relearn"  // por qué está en la cola
}

interface CurrentSession {
  sessionId: string
  examId: string
  index: number         // número de sesión
  queue: QueueItem[]    // tarjetas en orden
  position: number      // en cuál vas
  showingBack: boolean  // si ya diste vuelta la tarjeta
  results: {
    cardId: string
    rating: Rating
  }[]
  startedAt: Date
}
```

### ExamStats

Para la pantalla de Inicio.

```typescript
interface ExamStats {
  total: number
  seen: number
  mastered: number      // step > 2 y no débil
  weak: number
  stage: Stage
  daysLeft: number      // días hasta examDate
}
```

### SessionSummary

Para la pantalla que aparece al terminar una sesión.

```typescript
interface SessionSummary {
  reviewed: number
  correct: number
  failed: number
  newLearned: number
  durationMs: number
}
```

## Flujo de la app

### 1. Crear mazos y tarjetas

Se arman los mazos y sus tarjetas para el examen.

### 2. Configurar el examen

Se crea el examen con su fecha y se eligen los mazos que entran.

### 3. Primera sesión

Es más corta que las demás y todas sus tarjetas son nuevas. Funciona en bloques:

1. **Presentación:** se muestran unas pocas tarjetas nuevas con el frente y el reverso a la vez, para leerlas y tratar de aprenderlas.
2. **Prueba:** en la misma sesión, esas tarjetas vuelven a aparecer solo con el frente, y ahí se califican.
3. Se repite con el siguiente bloque hasta completar la cantidad de nuevas de la sesión.

### 4. Sesiones de aprendizaje

Se repasan las tarjetas ya vistas y se intercalan las tarjetas nuevas repartidas en forma pareja entre los repasos. Cada nueva pasa por presentación y prueba, igual que en la primera sesión.

### 5. Sesiones de consolidación

Empiezan cuando ya no quedan tarjetas nuevas. Solo se repasan las tarjetas que vencen, según el algoritmo que se explica en la Lógica de la app.

### 6. Consolidación total

Empieza cuando **todas** las tarjetas tienen `step > 2` y no son débiles (`weak = false`). Desde ahí, las sesiones son cortas y muestran tarjetas al azar, para mantener lo aprendido sin gastar tiempo de más.

### 7. Sesión final

Está disponible siempre y se puede hacer las veces que se quiera. Si todavía no se llegó a la consolidación total, la app avisa cuántas tarjetas faltan dominar. Muestra todas las tarjetas en orden aleatorio, como un simulacro del examen.

### Casos especiales

- **Se agregan tarjetas nuevas a un examen en curso:** el examen vuelve a la etapa de aprendizaje hasta que esas tarjetas se introduzcan.
- **Se finaliza el examen:** se marca como `finished` y sus datos se archivan.

## Lógica de la app

### 1. Crear el progreso del examen

Cada tarjeta necesita un ExamProgress por examen. Se crea en dos momentos:

- **Al crear el examen:** uno por cada tarjeta de los mazos que entran.
- **Al agregar una tarjeta** a un mazo que está en un examen activo: uno para esa tarjeta en cada examen activo. Como queda sin introducir, `getStage()` devuelve `learning`.

```typescript
const createProgress = (examId: string, cardId: string): ExamProgress => ({
  _id: crypto.randomUUID(),
  examId,
  cardId,
  step: 0,
  dueSession: 0,
  timesSeen: 0,
  lapses: 0,
  weak: false,
})

// Al crear el examen
const onExamCreated = (exam: Exam, cards: Card[]): ExamProgress[] =>
  cards
    .filter(c => exam.deckIds.includes(c.deckId))
    .map(c => createProgress(exam._id, c._id))

// Al agregar una tarjeta a un mazo
const onCardAdded = (card: Card, exams: Exam[]): ExamProgress[] =>
  exams
    .filter(e => e.status === "active" && e.deckIds.includes(card.deckId))
    .map(e => createProgress(e._id, card._id))
```

### 2. Cómo se arma la cola de tarjetas

La cola de cada sesión junta las tarjetas vencidas y algunas nuevas:

- **Vencidas (`due`):** tarjetas ya introducidas cuya `dueSession` es la sesión actual o una anterior. Van primero las débiles y después el resto.
- **Nuevas (`new`):** solo en las etapas `first` y `learning`: 15 en la primera sesión y 10 en las demás, o las que queden si son menos.
- **Intercalado:** se pone una nueva cada `gap` vencidas, con `gap = vencidas / nuevas`. Por ejemplo, con 30 vencidas y 6 nuevas, una nueva cada 5.
- **Prueba (`test`):** la primera vez, la nueva se muestra con frente y reverso juntos. Al tocar "Entendido", su prueba se inserta 4 posiciones más adelante.
- **Primera sesión:** no hay vencidas, así que las nuevas van seguidas. Como cada prueba se inserta 4 lugares después, quedan solos los bloques de 4 presentaciones y 4 pruebas.
- **Falladas (`relearn`):** si una tarjeta se califica con `again`, vuelve a aparecer 4 posiciones más adelante, igual que la prueba de las nuevas.

En la etapa `total`, la cola son 10 tarjetas al azar. En la sesión final, todas las tarjetas en orden aleatorio.

```typescript
const buildQueue = (
  progress: ExamProgress[],
  index: number,
  stage: Stage,
  isFinal = false // true en la sesión final
): QueueItem[] => {
  const shuffled = () => [...progress].sort(() => Math.random() - 0.5)

  // Sesión final: todas las tarjetas en orden aleatorio
  if (isFinal) return shuffled().map(p => ({ cardId: p.cardId, reason: "due" as const }))

  // Consolidación total: sesiones cortas con 10 tarjetas al azar
  if (stage === "total") return shuffled().slice(0, 10).map(p => ({ cardId: p.cardId, reason: "due" as const }))

  // Vencidas: ya introducidas y con sesión de repaso actual o anterior, débiles primero
  const dueCards: QueueItem[] = progress
    .filter(p => p.introducedSession !== undefined && p.dueSession <= index)
    .sort((a, b) => Number(b.weak) - Number(a.weak))
    .map(p => ({ cardId: p.cardId, reason: "due" as const }))

  // Nuevas: solo en las etapas first y learning
  const takesNew = stage === "first" || stage === "learning"
  const newCount = stage === "first" ? 15 : 10 // nuevas por sesión
  const freshCards: QueueItem[] = progress
    .filter(p => p.introducedSession === undefined)
    .slice(0, takesNew ? newCount : 0)
    .map(p => ({ cardId: p.cardId, reason: "new" as const }))

  if (freshCards.length === 0) return dueCards

  // Intercalado: una nueva cada `gap` vencidas
  const gap = Math.max(1, Math.floor(dueCards.length / freshCards.length))

  const mixed = dueCards.flatMap((card, i) => {
    const n = (i + 1) / gap - 1 // índice de la nueva que toca acá
    return Number.isInteger(n) && n < freshCards.length ? [card, freshCards[n]] : [card]
  })

  return [...mixed, ...freshCards.slice(Math.floor(dueCards.length / gap))] // las que sobran
}

// Reinserta una tarjeta 4 lugares más adelante:
// - al tocar "Entendido" en una presentación → reason "test"
// - al calificar con "again" → reason "relearn"
const scheduleAhead = (queue: QueueItem[], position: number, cardId: string, reason: "test" | "relearn") => {
  const at = Math.min(position + 4, queue.length) // si quedan menos de 4, al final
  queue.splice(at, 0, { cardId, reason })
}
```

### 3. Etapas

La etapa no depende de cuántas sesiones pasaron, sino del estado de las tarjetas. Se calcula al iniciar cada sesión.

| Etapa | Cuándo | Qué muestra |
| --- | --- | --- |
| `first` | No hay ninguna sesión hecha | Solo nuevas, en bloques de presentación y prueba, con un máximo de 15 |
| `learning` | Quedan tarjetas sin introducir | Repasos que vencen, con las nuevas intercaladas |
| `consolidation` | Todas introducidas, pero alguna con `step <= 2` o débil | Solo repasos que vencen |
| `total` | Todas con `step > 2` y `weak = false` | Sesiones cortas con tarjetas al azar |

La **sesión final** no es una etapa: está disponible siempre, aunque si el examen todavía no está en `total`, la app muestra una advertencia con la cantidad de tarjetas sin dominar. Se puede hacer las veces que se quiera y muestra todas las tarjetas en orden aleatorio.

```typescript
type Stage = "first" | "learning" | "consolidation" | "total"

function getStage(progress: ExamProgress[], sessionsDone: number): Stage {
  if (sessionsDone === 0) return "first"
  if (progress.some(p => p.introducedSession === undefined)) return "learning"
  if (progress.every(p => p.step > 2 && !p.weak)) return "total"
  return "consolidation"
}

// La sesión final siempre está disponible; devuelve una advertencia si aún no está todo dominado
function finalSessionWarning(progress: ExamProgress[]): string | null {
  const notMastered = progress.filter(p => !(p.step > 2 && !p.weak)).length
  return notMastered > 0 ? `Todavía tenés ${notMastered} tarjetas sin dominar` : null
}
```

Si se agregan tarjetas nuevas a un examen en `consolidation` o `total`, quedan sin introducir y `getStage` devuelve `learning` sola.

### 4. Responder una tarjeta

Intervalos en sesiones: `STEPS = [1, 2, 4, 8]`.

| Rating | step | Vuelve en | weak | lapses |
| --- | --- | --- | --- | --- |
| `again` | 0 | esta sesión (4 posiciones más adelante) y la siguiente | true | +1 |
| `hard` | igual | 1 sesión | sin cambio | — |
| `good` | +1 | `STEPS[step]` sesiones | false si step ≥ 2 | — |
| `easy` | +2 | `STEPS[step]` sesiones | false | — |

```typescript
const STEPS = [1, 2, 4, 8]

function answer(p: ExamProgress, rating: Rating, index: number): ExamProgress {
  let { step, weak, lapses } = p

  if (rating === "again") { step = 0; weak = true; lapses++ }
  if (rating === "good") step = Math.min(step + 1, STEPS.length - 1)
  if (rating === "easy") { step = Math.min(step + 2, STEPS.length - 1); weak = false }
  if (rating === "good" && step >= 2) weak = false

  const gap = rating === "again" || rating === "hard" ? 1 : STEPS[step]
  const dueSession = index + gap

  return {
    ...p, step, weak, lapses, dueSession,
    timesSeen: p.timesSeen + 1,
    introducedSession: p.introducedSession ?? index,
  }
}
```

Cada respuesta, además, guarda un **Review** y suma 1 a `results` de CurrentSession.

### 5. Flujo completo de una sesión

1. Calcular el `index` de la sesión y la etapa con `getStage()`.
2. **Al iniciar:** leer ExamProgress, armar la cola con `buildQueue()` y crear Session y CurrentSession.
3. Si la tarjeta es nueva (`new`): mostrar frente y reverso juntos. Al tocar "Entendido", llamar a `scheduleAhead()` con `"test"`.
4. Si no: mostrar frente → reverso → rating → `answer()`. Guardar ExamProgress y Review, y agregar la respuesta a `results`.
5. Si el rating es `again`, llamar a `scheduleAhead()` con `"relearn"`: la tarjeta vuelve 4 posiciones más adelante.
6. **Al terminar** (cola vacía): completar `finishedAt` y `cardsReviewed` en Session, mostrar SessionSummary y descartar CurrentSession.

Si la app se cierra a mitad de sesión, la cola se vuelve a armar desde ExamProgress. Lo respondido ya está guardado, así que no se pierde nada.

### 6. Progreso del examen

Se calcula desde ExamProgress, no se guarda:

- **Dominadas:** `step > 2 && !weak`. La barra principal es dominadas / total, y llega al 100% justo cuando el examen entra en la etapa total.
- **Vistas:** `introducedSession !== undefined`.
- **Débiles:** `weak === true`.