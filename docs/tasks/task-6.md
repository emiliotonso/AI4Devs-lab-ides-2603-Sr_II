# task-6: Infrastructure — PrismaCandidateRepository (Adaptador)

**Área:** Backend — `contexts/candidate/infrastructure/persistence/`  
**Puntos:** 8  
**Prioridad:** 6 — Implementa el puerto del repositorio. Sin él el caso de uso no puede persistir datos.  
**Estado:** ✅ Completada

---

## Problemas encontrados y soluciones

### P1: `instanceof Prisma.PrismaClientKnownRequestError` falla en tests de integración con SQLite
**Causa:** El cliente SQLite de pruebas (`generated/prisma-test-client`) es un módulo diferente al cliente PostgreSQL de producción (`@prisma/client`). El operador `instanceof` compara la cadena de prototipos, que difiere entre módulos distintos aunque sean estructuralmente idénticos.  
**Solución:** Reemplazar `instanceof Prisma.PrismaClientKnownRequestError` por `err instanceof Error && 'code' in err && err.code === 'P2002'`. Esta comprobación es agnóstica al origen del cliente Prisma.

### P2: Tests de integración incluidos en la suite de tests unitarios
**Causa:** `jest.config.js` tenía `roots: ['<rootDir>/src', '<rootDir>/test']`, que incluía `test/integration/`. Al cargarse sin `TEST_DATABASE_URL`, el constructor del cliente SQLite lanzaba un error de validación.  
**Solución:** Cambiar el root de tests unitarios a `'<rootDir>/test/units'`. Los tests de integración solo corren con `jest.integration.config.js`.

---

## Descripción

Crear el adaptador Prisma que implementa `CandidateRepository`. Mapea entre el agregado del dominio y los modelos de Prisma en ambas direcciones (dominio → Prisma y Prisma → dominio).

## Dependencias

### Debe finalizar antes de comenzar esta tarea
- **task-2** — El puerto `CandidateRepository` y las entidades del dominio deben existir.
- **task-3** — El stub del repositorio confirma la interfaz esperada.
- **task-5** — El cliente Prisma debe estar generado con los tipos correctos.

### Tareas que deben comenzarse al finalizar esta
- **task-8** — El controller instancia el repositorio y lo inyecta en el use case.

---

## Estructura de archivos a crear

```
backend/src/contexts/candidate/infrastructure/persistence/
  prisma-candidate.repository.ts

backend/src/modules/database/
  prisma.client.ts                  ← singleton del PrismaClient

backend/test/integration/contexts/candidate/infrastructure/
  prisma-candidate.repository.test.ts
```

---

## Especificación

### `prisma.client.ts`

Singleton del `PrismaClient` para toda la aplicación:

```typescript
import { PrismaClient } from '@prisma/client'
export const prismaClient = new PrismaClient()
```

### `prisma-candidate.repository.ts`

Implementa `CandidateRepository`:

```typescript
export class PrismaCandidateRepository implements CandidateRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async save(candidate: Candidate): Promise<Either<string, Candidate>>
}
```

**Flujo de `save`:**
1. Mapear el agregado `Candidate` a la estructura que espera `prisma.candidate.create`
2. Incluir `education` y `workExperience` como `createMany` anidado
3. Mapear el resultado Prisma de vuelta a entidades del dominio (`toDomain`)
4. Retornar `right(candidateWithId)` donde `id` ya es `Just<CandidateId>`
5. Si Prisma lanza `PrismaClientKnownRequestError` con código `P2002` → retornar `left('El email ya está registrado')`
6. Cualquier otro error de Prisma → **relanzar** (lo captura el error handler global)

**Mappers privados:**
- `toPersistence(candidate: Candidate)` → estructura Prisma
- `toDomain(record: PrismaCandidate & { education, workExperience })` → `Either<string, Candidate>`

---

## Tests de integración con SQLite

Configurar Jest para usar SQLite en los tests de integración:

```typescript
// jest.integration.config.js  
// DATABASE_URL=file:./test.db (SQLite)
// Antes de cada test: prisma.$executeRaw para limpiar tablas
// afterAll: eliminar test.db
```

### Casos de test
- [ ] `save` con candidato válido → retorna Right con `id = Just<CandidateId>` asignado por la BD
- [ ] `save` con educación y experiencia → persiste relaciones correctamente
- [ ] `save` con CV opcional (Nothing) → persiste `cvFilePath` como null en BD
- [ ] `save` con email duplicado → retorna Left (no lanza excepción)
- [ ] Mapeo de vuelta a dominio incluye `education` y `workExperience` como entidades del dominio

---

## Criterios de aceptación

- [ ] Implementa el puerto `CandidateRepository` (TypeScript obliga a implementar todos los métodos)
- [ ] No hay `try/catch` salvo para capturar `PrismaClientKnownRequestError P2002`
- [ ] `toDomain` retorna `Either<string, Candidate>` (no lanza)
- [ ] El `PrismaClient` se inyecta por constructor (DIP — no importa el singleton directamente)
- [ ] El singleton de `prismaClient` solo existe en `modules/database/prisma.client.ts`
- [ ] Todos los tests de integración pasan con SQLite

## Notas técnicas

El `onDelete: Cascade` en el schema garantiza que al eliminar un candidato se eliminan sus relaciones. No es necesario lógica adicional aquí.
