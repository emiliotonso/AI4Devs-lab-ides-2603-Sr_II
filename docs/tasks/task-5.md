# task-5: DB Migration — Aplicar schema y generar cliente Prisma

**Área:** Backend — Infrastructure / Persistence  
**Puntos:** 2  
**Prioridad:** 5 — La base de datos debe existir antes de poder implementar el adaptador de persistencia.  
**Estado:** ✅ Completada

---

## Descripción

Ejecutar la migración de Prisma para crear las tablas en PostgreSQL y regenerar el cliente tipado.

## Dependencias

### Debe finalizar antes de comenzar esta tarea
- **task-4** — El schema con los nuevos modelos debe estar definido.

### Tareas que deben comenzarse al finalizar esta
- **task-6** — El adaptador `PrismaCandidateRepository` requiere el cliente Prisma generado.

---

## Prerrequisitos de entorno

- Docker corriendo: `docker-compose up -d`
- task-4 completado y schema válido

## Pasos

```bash
cd backend
npx prisma migrate dev --name add_candidate_models
```

## Criterios de aceptación

- [ ] Migración ejecutada sin errores
- [ ] `backend/prisma/migrations/<timestamp>_add_candidate_models/migration.sql` generado
- [ ] Tablas `Candidate`, `Education`, `WorkExperience` existen en la BD
- [ ] Cliente Prisma exporta tipos `Candidate`, `Education`, `WorkExperience`
- [ ] `npm run build` compila sin errores de tipos Prisma

## Notas técnicas

Para los tests de integración (task-6) se usará SQLite en memoria con un schema equivalente, no esta instancia de PostgreSQL.
