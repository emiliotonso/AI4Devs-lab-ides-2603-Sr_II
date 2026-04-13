# task-4: Prisma Schema — Candidate, Education, WorkExperience

**Área:** Backend — Infrastructure / Persistence  
**Puntos:** 5  
**Prioridad:** 4 — Define el modelo de datos en la base de datos.  
**Estado:** ✅ Completada Requerido por el adaptador Prisma (task-6).

---

## Descripción

Extender `backend/prisma/schema.prisma` con los modelos de persistencia para candidatos y sus datos relacionados.

## Dependencias

### Debe finalizar antes de comenzar esta tarea
_Ninguna. Puede ejecutarse en paralelo con task-1, task-2 y task-3._

### Tareas que deben comenzarse al finalizar esta
- **task-5** — La migración aplica este schema a la base de datos.

---

## Archivos a modificar

- `backend/prisma/schema.prisma`

---

## Criterios de aceptación

- [ ] Modelo `Candidate`:
  - `id` Int, PK autoincrement
  - `firstName` String
  - `lastName` String
  - `email` String, `@unique`
  - `phone` String?
  - `address` String?
  - `cvFilePath` String?
  - `createdAt` DateTime, `@default(now())`
  - `updatedAt` DateTime, `@updatedAt`
  - `education Education[]`
  - `workExperience WorkExperience[]`

- [ ] Modelo `Education`:
  - `id` Int, PK autoincrement
  - `candidateId` Int
  - `institution` String
  - `title` String
  - `startDate` DateTime
  - `endDate` DateTime?
  - Relación: `candidate Candidate @relation(fields: [candidateId], references: [id], onDelete: Cascade)`

- [ ] Modelo `WorkExperience`:
  - `id` Int, PK autoincrement
  - `candidateId` Int
  - `company` String
  - `position` String
  - `description` String?
  - `startDate` DateTime
  - `endDate` DateTime?
  - Relación: `candidate Candidate @relation(fields: [candidateId], references: [id], onDelete: Cascade)`

- [ ] `prisma validate` ejecuta sin errores
- [ ] Schema es consistente con el dominio definido en task-2

## Notas técnicas

`cvFilePath` almacena la ruta relativa en disco (ej: `uploads/cv-12345.pdf`). No se almacena el binario en BD.
