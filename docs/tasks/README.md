# US-001: Añadir Candidato al Sistema — Task Breakdown

**Arquitectura:** Hexagonal (Ports & Adapters) + DDD  
**Stack:** React + TypeScript (frontend) | Express + TypeScript + Prisma + PostgreSQL (backend)  
**Tests:** Jest (backend) | React Testing Library (frontend) | Playwright (e2e)

---

## Criterio de puntuación

| Puntos | Complejidad |
|--------|-------------|
| 2 | Trivial (config, wiring simple) |
| 3 | Pequeño (una responsabilidad clara) |
| 5 | Medio (lógica moderada, varios archivos) |
| 8 | Grande (múltiples piezas integradas) |

---

## Resumen de tareas

### Backend

| Tarea | Área | Descripción | Pts | Depende de |
|-------|------|-------------|-----|------------|
| [task-1](task-1.md) | Shared | Either, Maybe, FvDate wrappers | 5 | — |
| [task-2](task-2.md) | Domain | Candidate aggregate + VOs + Repository port | 8 | task-1 |
| [task-3](task-3.md) | Application | CreateCandidateUseCase + Command | 5 | task-2 |
| [task-4](task-4.md) | Infra/DB | Prisma schema | 5 | — |
| [task-5](task-5.md) | Infra/DB | DB migration | 2 | task-4 |
| [task-6](task-6.md) | Infra/Persistence | PrismaCandidateRepository | 8 | task-2, task-3, task-5 |
| [task-7](task-7.md) | Infra/HTTP | Multer middleware | 3 | — |
| [task-8](task-8.md) | Infra/HTTP | Zod schema + validateRequest | 5 | task-3 |
| [task-9](task-9.md) | Infra/HTTP | CandidateController + Router | 5 | task-3, task-6, task-7, task-8 |
| [task-10](task-10.md) | Infra/Shared | Global error handler | 5 | — |
| [task-11](task-11.md) | Infra | Wiring index.ts + CORS | 3 | task-9, task-10 |

**Subtotal backend: 59 pts**

### Frontend

| Tarea | Área | Descripción | Pts | Depende de |
|-------|------|-------------|-----|------------|
| [task-12](task-12.md) | Routing | React Router + rutas | 3 | — |
| [task-13](task-13.md) | Form | Sección datos personales | 8 | — |
| [task-14](task-14.md) | Form | Sección Educación dinámica | 5 | task-13 |
| [task-15](task-15.md) | Form | Sección Experiencia Laboral dinámica | 5 | task-13 |
| [task-16](task-16.md) | Form | CV Upload Input | 5 | — |
| [task-17](task-17.md) | Service | Candidate API service | 5 | — |
| [task-18](task-18.md) | Integration | Formulario completo + E2E | 8 | task-13..17 |
| [task-19](task-19.md) | Nav | Botón Dashboard | 2 | task-12 |

**Subtotal frontend: 41 pts**

**Total: 100 pts**

---

## Grafo de dependencias

```
task-1 → task-2 → task-3 ──────────────────┐
                   └→ task-8 ──────────────→┤
task-4 → task-5 → task-6 (también ←task-2)─┤→ task-9 → task-11
task-7 ────────────────────────────────────→┘
task-10 ──────────────────────────────────────────────→ task-11

task-12 → task-19
task-13 → task-14 ─┐
task-13 → task-15 ─┤→ task-18
task-16 ───────────┤
task-17 ───────────┘
```

## Tareas paralelas desde el día 1

Se pueden iniciar simultáneamente: **task-1, task-4, task-7, task-10, task-12, task-13, task-16, task-17**
