# API Flashcard

API REST para estudiar con flashcards organizadas en mazos, exámenes y sesiones de repaso.
App personal: un solo usuario, sin roles.

- **Base URL:** `http://localhost:<PORT>/api` (`PORT` en `server/.env`)
- **Formato:** JSON en el body y en las respuestas
- **Tipos:** todos los schemas están en `shared/` (zod) y se pueden importar desde el cliente

## Índice

- [Convenciones](#convenciones)
- [Auth](#auth)
- [Decks](#decks)
- [Cards](#cards)
- [Exams](#exams)
- [Sessions](#sessions)
- [Exam Progress](#exam-progress)
- [Reviews](#reviews)
- [Efectos en cascada](#efectos-en-cascada)
- [Scripts](#scripts)

---

## Convenciones

### Autenticación

Todas las rutas, salvo `POST /auth/login`, requieren el JWT en el header `token`:

```
token: <jwt>
```

El token dura **20 horas**.

### Ids

Los ids son ObjectId de Mongo: 24 caracteres hexadecimales. Un id mal formado en la URL devuelve `400`.

### Campos automáticos

Todos los documentos incluyen `_id`, `createdAt` y `updatedAt`. Nunca se envían, los pone el servidor.

### Filtros

Los `GET` de listas aceptan filtros por query string. Todos son opcionales y se combinan con AND.
No hay rutas `GET /:id`: para traer un solo documento se usa el filtro `?_id=`.

```
GET /api/cards?deckId=6b16...&type=basic
```

### Campos extra

Los campos del body que no forman parte del schema se ignoran sin error.

### Errores

| Status | Cuándo | Body |
|---|---|---|
| `400` | El body, los params o la query no cumplen el schema | `{ "errors": [{ "path": "unit", "message": "..." }] }` |
| `400` | JSON mal formado, dato inválido para Mongo, login incorrecto | `{ "message": "..." }` |
| `401` | Falta el token o no es válido | `{ "message": "Token needed" }` / `{ "message": "Invalid token" }` |
| `404` | Recurso o ruta inexistente | `{ "message": "Deck not found" }` |
| `409` | Conflicto: duplicado o regla de negocio | `{ "message": "..." }` |
| `500` | Error inesperado | `{ "message": "Internal server error" }` |

---

## Auth

### `POST /auth/login`

No requiere token.

```json
{ "username": "mi_usuario", "password": "********" }
```

**200 →**

```json
{
    "token": "eyJhbGciOi...",
    "user": { "_id": "...", "username": "mi_usuario", "name": "...", "createdAt": "...", "updatedAt": "..." }
}
```

| Error | Status |
|---|---|
| Usuario o contraseña incorrectos | `400 Login invalid` |

### `GET /auth/me`

Devuelve el usuario del token. **200 →** `User`.

---

## Decks

Mazo de cartas de una materia y unidad.

```ts
interface Deck {
    _id: string;
    subject: string;
    unit: string;
    type: "theory" | "practice";
    createdAt: Date;
    updatedAt: Date;
}
```

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/decks` | Lista mazos |
| `POST` | `/decks` | Crea un mazo |
| `PATCH` | `/decks/:id` | Edita un mazo |
| `DELETE` | `/decks/:id` | Borra un mazo **y todo lo que depende de él** |

**Filtros:** `_id`, `subject`, `unit`, `type` (búsqueda exacta).

**Body de `POST`** (todos requeridos) / **`PATCH`** (todos opcionales):

| Campo | Tipo | Reglas |
|---|---|---|
| `subject` | string | 1–100 caracteres, se recorta |
| `unit` | string | 1–100 caracteres, se recorta |
| `type` | `"theory"` \| `"practice"` | |

**`DELETE`** → ver [cascada](#efectos-en-cascada).

---

## Cards

```ts
interface Card {
    _id: string;
    deckId: string;
    front: string;
    back: string;
    type: "basic" | "proof" | "exercise";
    createdAt: Date;
    updatedAt: Date;
}
```

`front` y `back` admiten LaTeX e imágenes; no tienen largo máximo.

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/cards` | Lista cartas |
| `POST` | `/cards` | Crea una carta |
| `PATCH` | `/cards/:id` | Edita una carta |
| `DELETE` | `/cards/:id` | Borra una carta, su progreso y sus reviews |

**Filtros:** `_id`, `deckId`, `type`.

**Body de `POST`** (todos requeridos) / **`PATCH`** (todos opcionales):

| Campo | Tipo | Reglas |
|---|---|---|
| `deckId` | id | El mazo debe existir (`404 Deck not found`) |
| `front` | string | mín. 1 caracter |
| `back` | string | mín. 1 caracter |
| `type` | `"basic"` \| `"proof"` \| `"exercise"` | |

**Efectos:**

- **Crear:** se crea su `ExamProgress` en cada examen **activo** que incluye su mazo.
- **Cambiar de mazo (`deckId`):** se borra su progreso en los exámenes que no incluyen el mazo nuevo y se crea en los exámenes activos que sí. Sus reviews se conservan.

---

## Exams

```ts
interface Exam {
    _id: string;
    name: string;
    deckIds: string[];
    examDate: Date;
    status: "active" | "finished";
    createdAt: Date;
    updatedAt: Date;
}
```

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/exams` | Lista exámenes |
| `POST` | `/exams` | Crea un examen |
| `PATCH` | `/exams/:id` | Edita un examen |
| `DELETE` | `/exams/:id` | Borra un examen, sus sesiones, progreso y reviews |

**Filtros:** `_id`, `status`.

**Body de `POST`** (todos requeridos):

| Campo | Tipo | Reglas |
|---|---|---|
| `name` | string | 1–100 caracteres |
| `deckIds` | id[] | Mín. 1. Todos deben existir (`404 Deck not found`). Los duplicados se quitan solos |
| `examDate` | fecha ISO | |

`status` no se envía al crear: empieza en `"active"`.

**Body de `PATCH`** (todos opcionales): `name`, `deckIds`, `examDate`, `status`.

**Reglas y efectos:**

- **Crear:** se crea un `ExamProgress` por cada carta de sus mazos.
- **Agregar mazos:** se crea progreso para las cartas de los mazos nuevos (solo si el examen está activo).
- **Quitar mazos:** se borra el progreso de las cartas de esos mazos **en este examen**. Las reviews se conservan.
- **Un examen terminado no se puede reactivar:** `finished → active` devuelve `409 Finished exam cannot be reactivated`.
- Si se borran todos sus mazos, el examen queda con `deckIds: []`.

---

## Sessions

Una sesión de estudio de un examen. Es un **registro**: no se puede borrar.

```ts
interface Session {
    _id: string;
    examId: string;
    index: number;
    startedAt: Date;
    finishedAt: Date | null;
    cardsReviewed: number;
    createdAt: Date;
    updatedAt: Date;
}
```

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/sessions` | Lista sesiones, ordenadas por `index` |
| `POST` | `/sessions` | Inicia una sesión |
| `PATCH` | `/sessions/:id` | Actualiza o termina una sesión |

**Filtros:** `_id`, `examId`.

**Body de `POST`:**

```json
{ "examId": "..." }
```

El examen debe existir (`404 Exam not found`). El servidor pone:

| Campo | Valor |
|---|---|
| `index` | Última sesión del examen + 1 (empieza en 1) |
| `startedAt` | Ahora |
| `finishedAt` | `null` |
| `cardsReviewed` | `0` |

**Body de `PATCH`** (todos opcionales):

| Campo | Tipo | Reglas |
|---|---|---|
| `finishedAt` | fecha ISO \| `null` | `null` = en curso |
| `cardsReviewed` | entero | ≥ 0 |

---

## Exam Progress

Estado de una carta dentro de un examen (algoritmo de repaso). Hay uno por cada par examen + carta.

**Lo crea y borra el servidor**: no hay `POST` ni `DELETE`.

```ts
interface ExamProgress {
    _id: string;
    examId: string;
    cardId: string;
    introducedSession?: number;
    step: number;
    dueSession: number;
    timesSeen: number;
    lapses: number;
    weak: boolean;
    createdAt: Date;
    updatedAt: Date;
}
```

Valores iniciales: `step`, `dueSession`, `timesSeen` y `lapses` en `0`, `weak: false`, sin `introducedSession`.

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/exam-progress` | Lista progreso |
| `PATCH` | `/exam-progress/:id` | Actualiza el progreso de una carta |

**Filtros:** `_id`, `examId`, `cardId`, `weak` (`true` \| `false`).

**Body de `PATCH`** (todos opcionales). `examId` y `cardId` no se pueden cambiar.

| Campo | Tipo | Reglas |
|---|---|---|
| `introducedSession` | entero | ≥ 1 |
| `step` | entero | ≥ 0 |
| `dueSession` | entero | ≥ 0 |
| `timesSeen` | entero | ≥ 0 |
| `lapses` | entero | ≥ 0 |
| `weak` | boolean | |

**Cuándo se crea:** al crear un examen, al crear una carta, al agregar mazos a un examen activo y al mover una carta a un mazo de un examen activo. Nunca en exámenes terminados.

---

## Reviews

Cada respuesta a una carta durante una sesión. Es un **registro para estadísticas**: no se edita ni se borra, y **no modifica** el `ExamProgress` ni la sesión (eso lo hace el cliente con sus `PATCH`).

```ts
interface Review {
    _id: string;
    examId: string;
    cardId: string;
    sessionId: string;
    rating: "again" | "hard" | "good" | "easy";
    reviewAt: Date;
    msTaken: number;
    createdAt: Date;
    updatedAt: Date;
}
```

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/reviews` | Lista reviews, ordenadas por `reviewAt` |
| `POST` | `/reviews` | Registra una respuesta |

**Filtros:** `_id`, `examId`, `sessionId`, `cardId`, `rating`.

**Body de `POST`** (todos requeridos):

| Campo | Tipo | Reglas |
|---|---|---|
| `sessionId` | id | La sesión debe existir y estar abierta |
| `cardId` | id | La carta debe pertenecer al examen de la sesión |
| `rating` | `"again"` \| `"hard"` \| `"good"` \| `"easy"` | |
| `msTaken` | entero | ≥ 0, tiempo de respuesta en ms |

El servidor pone `examId` (el de la sesión) y `reviewAt` (ahora).

| Error | Status |
|---|---|
| Sesión inexistente | `404 Session not found` |
| Sesión terminada | `409 Session is finished` |
| Carta fuera del examen | `404 Card is not part of this exam` |

---

## Efectos en cascada

| Al borrar | Se borra | Se modifica |
|---|---|---|
| **Deck** | Sus cartas, el progreso y las reviews de esas cartas | Se quita de los `deckIds` de los exámenes |
| **Card** | Su progreso y sus reviews | — |
| **Exam** | Sus sesiones, su progreso y sus reviews | — |

Sessions, Exam Progress y Reviews no se borran directamente.

---

## Scripts

Desde `server/`:

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor en modo desarrollo |
| `npm run build` | Compila a `dist/` |
| `npm start` | Corre la versión compilada |
| `npm run seed:user -- <username> <password> <nombre>` | Crea el usuario |

Variables de entorno (`server/.env`): `PORT`, `MONGODB_CNN`, `SECRET_OR_PRIVATE_KEY`, `CORS_ORIGIN` (opcional, por defecto `http://localhost:5173`).
