# NextMove

Aplicación de gestión de proyectos y tareas en equipo, con un asistente de IA. Proyecto fullstack de bootcamp con el stack MERN.

## Estado

En desarrollo.

| Parte | Estado |
|---|---|
| Asistente de IA (chat con respuesta en streaming) | Funcional |
| Modelos de usuario y token | Definidos |
| Modelo de proyecto, tareas y notas | En progreso |
| Autenticación, proyectos y tareas | Pendiente |

## Tecnologías

- **Frontend:** React, TypeScript, Vite
- **Backend:** Node.js, Express, Mongoose
- **Base de datos:** MongoDB (en Docker)
- **IA:** API de Claude (Anthropic)

## Requisitos

- Node.js 22.12 o superior
- Docker
- Una clave de API de Anthropic (solo para el asistente)

## Puesta en marcha

### 1. Base de datos

```sh
docker compose up -d
```

### 2. Backend

```sh
cd backend
npm install
cp .env.example .env   # y rellena ANTHROPIC_API_KEY
npm run dev
```

La API queda en `http://localhost:4000`. Para comprobarla: `http://localhost:4000/api/health`.

### 3. Frontend

En otra terminal:

```sh
cd frontend
npm install
npm run dev
```

Abre la dirección que muestra Vite (por defecto `http://localhost:5173`). Las peticiones a `/api` se redirigen al backend.

## Variables de entorno (`backend/.env`)

| Variable | Descripción |
|---|---|
| `PORT` | Puerto de la API (4000) |
| `MONGO_URI` | Conexión a MongoDB |
| `ANTHROPIC_API_KEY` | Clave de la API de Anthropic. No la subas al repositorio |
| `ASSISTANT_EFFORT` | `medium` o `high` |

## Estructura

```
nextmove/
├── backend/src/
│   ├── assistant/   # Endpoint del asistente de IA
│   ├── models/      # Modelos de Mongoose
│   └── index.js     # Servidor Express
├── frontend/src/
│   └── features/assistant/   # Chat del asistente
└── docker-compose.yml        # MongoDB
```

## Ramas

| Rama | Uso |
|---|---|
| `main` | Rama principal |
| `dev` | Partes terminadas e integración con el backend |
| `front-dev` | Desarrollo del frontend |
| `back-dev` | Desarrollo del backend |

## Licencia

[MIT](LICENSE)
