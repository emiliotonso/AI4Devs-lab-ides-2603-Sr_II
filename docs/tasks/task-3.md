# task-3: Application Layer — CreateCandidateUseCase

**Área:** Backend — `contexts/candidate/application/`  
**Puntos:** 5  
**Prioridad:** 3 — Orquesta el caso de uso principal  
**Estado:** ✅ Completada

---

## Problemas encontrados y soluciones

### P1: TypeScript no puede narrowear ternario con `fromNullable(endDate.right)`
**Causa:** El ternario `endDate !== undefined && !isLeft(endDate) ? fromNullable(endDate.right) : fromNullable(undefined)` producía el tipo `Just<FvDate> | Nothing | Just<undefined>` porque TypeScript no podía desambiguar que `fromNullable(undefined)` debería ser `Maybe<FvDate>`, no `Maybe<undefined>`.  
**Solución:** Reemplazar el ternario por un bloque `if/else` explícito con asignación a una variable local tipada `let endDate: Maybe<FvDate>`. TypeScript puede narrowear correctamente en este patrón.

### P2: `CandidateRepositoryStub` no implementaba `count()` — suite de tests falla al compilar
**Causa:** Al añadir `GET /candidates/stats` (Octavo Prompt), se extendió `CandidateRepository` con el método `count(): Promise<number>`. El stub de test `test/stubs/candidate.repository.stub.ts` no fue actualizado, por lo que TypeScript rechazaba la asignación del stub al tipo `CandidateRepository` en el test del use case.  
**Solución:** Añadir `async count(): Promise<number> { return this._saved.length }` al `CandidateRepositoryStub`. Los 145 tests del backend pasan correctamente.  
**Archivos modificados:** `backend/test/stubs/candidate.repository.stub.ts`

---

## Descripción

Implementar el caso de uso `CreateCandidateUseCase` que recibe un comando, construye el agregado `Candidate` a través del dominio y lo persiste via el puerto `CandidateRepository`.

## Dependencias

### Debe finalizar antes de comenzar esta tarea
- **task-2** — Las entidades, VOs y el puerto del repositorio deben estar definidos.

### Tareas que deben comenzarse al finalizar esta
- **task-8** — El controller (infrastructure) instancia y ejecuta este caso de uso.

---

## Estructura de archivos a crear

```
backend/src/contexts/candidate/application/create-candidate/
  create-candidate.command.ts
  create-candidate.use-case.ts

backend/test/units/contexts/candidate/application/
  create-candidate.use-case.test.ts

backend/test/stubs/
  candidate.repository.stub.ts
```

---

## Especificación

### `create-candidate.command.ts`

Objeto plano (no clase) con los datos de entrada del caso de uso — ya validados por la capa de infrastructure antes de llegar aquí:

```typescript
export type CreateCandidateCommand = {
  readonly firstName: string
  readonly lastName: string
  readonly email: string
  readonly phone: string | undefined
  readonly address: string | undefined
  readonly cvFilePath: string | undefined
  readonly education: ReadonlyArray<{
    institution: string
    title: string
    startDate: string   // ISO date string
    endDate?: string
  }>
  readonly workExperience: ReadonlyArray<{
    company: string
    position: string
    description?: string
    startDate: string
    endDate?: string
  }>
}
```

### `create-candidate.use-case.ts`

```typescript
export class CreateCandidateUseCase {
  constructor(private readonly repository: CandidateRepository) {}

  async execute(command: CreateCandidateCommand): Promise<Either<string, Candidate>>
}
```

Flujo interno:
1. Construir value objects: `Email.of(command.email)`
2. Construir entidades `Education` y `WorkExperience` con `FvDate`
3. Si alguna construcción falla → retornar `left(errorMessage)`
4. Construir `Candidate.create(...)` con id=Nothing (aún no persiste)
5. Llamar `this.repository.save(candidate)`
6. Retornar el `Either` resultante del repositorio

**No hay `try/catch`** — los errores se modelan como `Left`.

### `candidate.repository.stub.ts`

Implementación en memoria del puerto para usar en tests de la capa application:

```typescript
export class CandidateRepositoryStub implements CandidateRepository {
  private saved: Candidate[] = []

  async save(candidate: Candidate): Promise<Either<string, Candidate>>
  getSaved(): Candidate[]           // helper para assertions en tests
  simulateError(error: string): void  // fuerza que el próximo save retorne Left
}
```

---

## Criterios de aceptación

### Tests unitarios (con stub, sin BD real)

- [ ] Comando con datos válidos → `save` es llamado con el agregado correcto → retorna Right<Candidate>
- [ ] Email inválido en el comando → retorna Left sin llamar `save`
- [ ] `endDate` anterior a `startDate` en educación → retorna Left sin llamar `save`
- [ ] `endDate` anterior a `startDate` en experiencia → retorna Left sin llamar `save`
- [ ] `firstName` vacío → retorna Left
- [ ] Repositorio retorna Left (error de persistencia) → el use case propaga el Left
- [ ] Candidato creado tiene `id = Nothing` antes de ser persistido

---

## Convenciones aplicadas

- El use case solo conoce el puerto (`CandidateRepository`), nunca el adaptador (`PrismaCandidateRepository`)
- DIP: la dependencia se inyecta por constructor
- No `try/catch`
- No `any`
- El command es inmutable (`readonly` en todos los campos)
