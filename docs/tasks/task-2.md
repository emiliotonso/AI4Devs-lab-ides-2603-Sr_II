# task-2: Domain Layer — Candidate Aggregate, Value Objects y Repository Port

**Área:** Backend — `contexts/candidate/domain/`  
**Puntos:** 8  
**Prioridad:** 2 — Es el núcleo del negocio.  
**Estado:** ✅ Completada

---

## Problemas encontrados y soluciones

### P1: `helpers.ts` interpretado como test suite por Jest
**Causa:** El `testRegex` original `((/tests?)/.*|(\\.|/)(test|spec))\\.tsx?$` matcheaba cualquier archivo dentro de `test/`, incluyendo helpers sin tests.  
**Solución:** Simplificar el regex a `(\\.|/)(test|spec)\\.tsx?$` para exigir el sufijo `.test.ts` o `.spec.ts` en el nombre del archivo.

### P2: `nothing<string>()` — TypeScript no acepta type arguments
**Causa:** `nothing` está definida como `(): Nothing` sin parámetros genéricos. TypeScript no permite `nothing<string>()`.  
**Solución:** Usar `nothing()` sin type argument. TypeScript infiere correctamente `Nothing` como subtipo de `Maybe<string>` por la unión discriminada. Define qué es un Candidato, sus invariantes y el contrato que cualquier adaptador de persistencia debe cumplir.

---

## Descripción

Implementar el dominio puro del contexto Candidate: entidades, value objects y la interfaz (puerto) del repositorio. No hay dependencias de Express, Prisma ni ningún framework externo.

## Dependencias

### Debe finalizar antes de comenzar esta tarea
- **task-1** — Las entidades y VOs usan `Either`, `Maybe` y `FvDate`.

### Tareas que deben comenzarse al finalizar esta
- **task-3** — El caso de uso opera sobre estas entidades y usa el puerto del repositorio.
- **task-6** — El adaptador Prisma implementa el puerto definido aquí.

---

## Estructura de archivos a crear

```
backend/src/contexts/candidate/domain/
  candidate-id.value-object.ts
  email.value-object.ts
  education.entity.ts
  work-experience.entity.ts
  candidate.entity.ts
  candidate.repository.ts          ← puerto (interface)

backend/test/units/contexts/candidate/domain/
  candidate-id.value-object.test.ts
  email.value-object.test.ts
  education.entity.test.ts
  work-experience.entity.test.ts
  candidate.entity.test.ts
```

---

## Especificación de Value Objects

### `email.value-object.ts`
- Constructor privado; factory `Email.of(raw: string): Either<string, Email>`
- Válido: formato `x@y.z`, trim, lowercase
- Inválido: Left con mensaje `'Formato de email inválido'`
- `value` getter retorna el string normalizado
- Inmutable (`readonly`)

### `candidate-id.value-object.ts`
- Wrappea `number`
- `CandidateId.of(n: number): Either<string, CandidateId>` — Left si `n <= 0`
- `value` getter retorna el número

---

## Especificación de Entidades

### `education.entity.ts`
Campos (todos inmutables):
- `institution: string`
- `title: string`
- `startDate: FvDate`
- `endDate: Maybe<FvDate>`

Factory: `Education.create(props): Either<string, Education>`
Invariante: si `endDate` es Just, debe ser posterior a `startDate`.

### `work-experience.entity.ts`
Campos:
- `company: string`
- `position: string`
- `description: Maybe<string>`
- `startDate: FvDate`
- `endDate: Maybe<FvDate>`

Factory: `WorkExperience.create(props): Either<string, WorkExperience>`
Invariante: si `endDate` es Just, debe ser posterior a `startDate`.

### `candidate.entity.ts`
Campos:
- `id: Maybe<CandidateId>` (Nothing cuando aún no persiste)
- `firstName: string`
- `lastName: string`
- `email: Email`
- `phone: Maybe<string>`
- `address: Maybe<string>`
- `cvFilePath: Maybe<string>`
- `education: readonly Education[]`
- `workExperience: readonly WorkExperience[]`

Factory: `Candidate.create(props): Either<string, Candidate>`
Invariantes:
- `firstName` y `lastName` no pueden ser strings vacíos
- `email` debe ser un `Email` válido (ya validado por su VO)

---

## Puerto: `candidate.repository.ts`

```typescript
import { Either } from '@modules/shared/domain/either'
import { Candidate } from './candidate.entity'

export interface CandidateRepository {
  save(candidate: Candidate): Promise<Either<string, Candidate>>
}
```

---

## Criterios de aceptación

### Value Objects
- [ ] `Email.of('test@example.com')` → Right con value `'test@example.com'`
- [ ] `Email.of('invalid')` → Left
- [ ] `Email.of(' TEST@EXAMPLE.COM ')` → Right con value `'test@example.com'` (normalizado)
- [ ] `CandidateId.of(1)` → Right; `CandidateId.of(0)` → Left

### Entidades
- [ ] `Education.create` con `endDate` anterior a `startDate` → Left
- [ ] `WorkExperience.create` con `endDate` anterior a `startDate` → Left
- [ ] `Candidate.create` con firstName vacío → Left
- [ ] `Candidate.create` con todos los datos válidos → Right<Candidate>
- [ ] `id` es `Maybe<CandidateId>` — Nothing al crear (antes de persistir)

### Puerto
- [ ] Interface exportada correctamente
- [ ] No tiene dependencias de Prisma ni de Express

---

## Convenciones aplicadas

- No `null`/`undefined` en domain — usar `Maybe<T>`
- No `try/catch`
- No `enum` — si se necesitan constantes, usar `Object.freeze + as const`
- No `Date` nativo — usar `FvDate`
- Imports: no relativos más allá de 1 nivel (configurar path alias `@modules/` en tsconfig)
