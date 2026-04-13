# task-9: Infrastructure — CandidateController + CandidateRouter

**Área:** Backend — `contexts/candidate/infrastructure/http/`  
**Puntos:** 5  
**Prioridad:** 9 — Expone el caso de uso via HTTP. Une todos los middlewares y el use case en el punto de entrada de la API.  
**Estado:** ✅ Completada

---

## Problemas encontrados y soluciones

### P1: Error del fileFilter de multer devuelve 500 en lugar de 400
**Causa:** El error handler del test app no distinguía entre `MulterError`, `Error` del fileFilter ni errores del dominio. El `err.status` era `undefined` para errores lanzados por multer, resultando en 500.  
**Solución:** El error handler (en test y futuro task-10 global) debe chequear explícitamente `instanceof multer.MulterError` y el mensaje del fileFilter para devolver 400.

---

## Descripción

Crear el controller que mapea la request HTTP a un `CreateCandidateCommand`, ejecuta el use case y retorna la response. Crear el router que encadena los middlewares.

## Dependencias

### Debe finalizar antes de comenzar esta tarea
- **task-3** — El `CreateCandidateUseCase` debe existir.
- **task-6** — El `PrismaCandidateRepository` debe estar disponible.
- **task-7** — El middleware `uploadCv` debe estar disponible.
- **task-8** — El schema Zod y `validateRequest` deben estar disponibles.

### Tareas que deben comenzarse al finalizar esta
- **task-10** — El error handler y el wiring en `index.ts`.

---

## Estructura de archivos a crear

```
backend/src/contexts/candidate/infrastructure/http/
  candidate.controller.ts
  candidate.router.ts

backend/test/integration/contexts/candidate/infrastructure/http/
  candidate.router.test.ts         ← tests con Supertest
```

---

## Especificación

### `candidate.controller.ts`

```typescript
export class CandidateController {
  constructor(private readonly useCase: CreateCandidateUseCase) {}

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const command: CreateCandidateCommand = {
      ...req.body,
      cvFilePath: req.file?.path,
    }
    const result = await this.useCase.execute(command)
    if (isLeft(result)) {
      next({ status: 422, message: result.left })
      return
    }
    res.status(201).json(toCandidateResponse(result.right))
  }
}
```

**`toCandidateResponse`**: mapea `Candidate` (dominio) a un objeto JSON plano para la response. No expone internals del dominio.

### `candidate.router.ts`

```typescript
export const createCandidateRouter = (controller: CandidateController): Router => {
  const router = Router()
  router.post('/', uploadCv, validateRequest(CreateCandidateSchema), controller.create)
  return router
}
```

**Composición root** (en `index.ts`, task-10):
```typescript
const repository  = new PrismaCandidateRepository(prismaClient)
const useCase     = new CreateCandidateUseCase(repository)
const controller  = new CandidateController(useCase)
const router      = createCandidateRouter(controller)
app.use('/candidates', router)
```

---

## Tests de integración con Supertest

```typescript
// Usar una instancia de Express configurada para test, con SQLite
describe('POST /candidates', () => {
  // happy path
  // validación fallida
  // email duplicado
  // archivo inválido
  // sin archivo (CV opcional)
})
```

### Casos de test

- [ ] `POST /candidates` con body válido y sin CV → 201 con candidato en JSON
- [ ] `POST /candidates` con body válido y CV PDF → 201, `cvFilePath` presente en response
- [ ] `POST /candidates` body sin `email` → 400 con `details` de Zod
- [ ] `POST /candidates` con email duplicado → 409
- [ ] `POST /candidates` con CV de tipo incorrecto → 400
- [ ] `POST /candidates` con educación y experiencia → 201, relaciones en response
- [ ] `POST /candidates` con `endDate` anterior a `startDate` en educación → 422

---

## Criterios de aceptación

- [ ] Controller no tiene `try/catch`
- [ ] Errores de dominio (Left) → `next({ status: 422, message })` (procesados por error handler)
- [ ] `toCandidateResponse` no expone clases del dominio ni instancias de FvDate/Email directamente
- [ ] Router usa factory function (no instancia directa — facilita tests)
- [ ] Todos los tests de integración pasan
