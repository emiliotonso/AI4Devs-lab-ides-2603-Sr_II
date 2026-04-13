# task-8: Infrastructure — Zod Schema + validateRequest Middleware

**Área:** Backend — `contexts/candidate/infrastructure/http/`  
**Puntos:** 5  
**Prioridad:** 8 — Define el contrato HTTP de la API. Garantiza que ningún dato inválido llega al caso de uso.

---

## Descripción

Instalar Zod y crear el schema de validación HTTP para la creación de candidatos junto con el middleware genérico `validateRequest`. Transforma los datos de la request HTTP en un `CreateCandidateCommand` seguro.

## Dependencias

### Debe finalizar antes de comenzar esta tarea
- **task-3** — El `CreateCandidateCommand` debe estar definido para saber qué validar.

### Tareas que deben comenzarse al finalizar esta
- **task-9** — El controller usa `validateRequest` + el schema Zod.

---

## Instalación

```bash
cd backend
npm install zod
```

## Estructura de archivos a crear

```
backend/src/contexts/candidate/infrastructure/http/
  candidate.schema.ts              ← schema Zod
  validate-request.middleware.ts   ← middleware genérico

backend/test/units/contexts/candidate/infrastructure/http/
  candidate.schema.test.ts
  validate-request.middleware.test.ts
```

---

## Especificación

### `candidate.schema.ts`

```typescript
import { z } from 'zod'

const EducationSchema = z.object({
  institution: z.string().min(1),
  title:       z.string().min(1),
  startDate:   z.string().datetime({ offset: true }).or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
  endDate:     z.string().optional(),
})

const WorkExperienceSchema = z.object({
  company:     z.string().min(1),
  position:    z.string().min(1),
  description: z.string().optional(),
  startDate:   z.string(),
  endDate:     z.string().optional(),
})

// preprocess para parsear arrays que llegan como JSON string en multipart/form-data
export const CreateCandidateSchema = z.object({
  firstName:      z.string().min(1),
  lastName:       z.string().min(1),
  email:          z.string().email(),
  phone:          z.string().optional(),
  address:        z.string().optional(),
  education:      z.preprocess(parseJsonArray, z.array(EducationSchema)).optional().default([]),
  workExperience: z.preprocess(parseJsonArray, z.array(WorkExperienceSchema)).optional().default([]),
})

export type CreateCandidateHttpInput = z.infer<typeof CreateCandidateSchema>
```

### `validate-request.middleware.ts`

```typescript
export const validateRequest = (schema: z.ZodSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body)
    if (!result.success) {
      next({ status: 400, details: result.error.flatten() })
      return
    }
    req.body = result.data
    next()
  }
```

---

## Criterios de aceptación

### Schema
- [ ] `firstName`/`lastName` vacíos → error de validación
- [ ] `email` sin formato válido → error
- [ ] `education` como string JSON `'[{"institution":"UPM",...}]'` → parseado correctamente (multipart)
- [ ] `education` como array directo → también funciona (JSON body)
- [ ] `workExperience` con datos incompletos (falta `company`) → error con detalle del campo
- [ ] Campos opcionales ausentes → valores por defecto (`[]` para arrays)

### Middleware
- [ ] Body inválido → llama `next` con `{ status: 400, details }` (no responde directamente)
- [ ] Body válido → `req.body` contiene el valor parseado por Zod, llama `next()`
- [ ] Tipado TypeScript correcto: `req.body` es `CreateCandidateHttpInput` después del middleware

### Tests
- [ ] Todos los casos de validación cubiertos
- [ ] Middleware funciona con cualquier schema Zod (es genérico)
