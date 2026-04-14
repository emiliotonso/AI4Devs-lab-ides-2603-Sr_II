# US-001: Añadir Candidato al Sistema

**Tipo:** User Story  
**Rol:** Reclutador  
**Estado:** En desarrollo

---

## Historia

> Como reclutador,  
> quiero tener la capacidad de añadir candidatos al sistema ATS,  
> para que pueda gestionar sus datos y procesos de selección de manera eficiente.

---

## Criterios de Aceptación

| # | Criterio | Estado |
|---|----------|--------|
| CA-1 | Botón/enlace visible en el dashboard para añadir candidato | Pendiente |
| CA-2 | Formulario con campos: nombre, apellido, email, teléfono, dirección, educación, experiencia | Pendiente |
| CA-3 | Validación de datos: email con formato válido, campos obligatorios no vacíos | Pendiente |
| CA-4 | Carga de CV en formato PDF o DOCX | Pendiente |
| CA-5 | Mensaje de confirmación al añadir exitosamente | Pendiente |
| CA-6 | Mensaje de error adecuado ante fallo de servidor o conexión | Pendiente |
| CA-7 | Accesible y compatible con diferentes dispositivos y navegadores | Pendiente |

---

## Notas

- Interfaz intuitiva para minimizar tiempo de entrenamiento
- Considerar autocompletado en campos de educación y experiencia (fuera de scope v1)

---

## Decisiones Técnicas

| Decisión | Justificación |
|----------|---------------|
| Arquitectura Hexagonal + DDD | Definido en AGENTS.md. Alta cohesión, bajo acoplamiento, dominio independiente de frameworks |
| Either / Maybe en vez de null/undefined | Convención del proyecto (AGENTS.md). Flujos fallibles explícitos sin excepciones |
| FvDate wrapper sobre Date nativo | Convención del proyecto. Previene bugs de mutabilidad y zonas horarias |
| Zod para validación HTTP | Schema-first, tipos inferidos, integración natural con TypeScript |
| SQLite en tests de integración | Aislamiento sin Docker en CI, Prisma soporta ambos dialectos |
| Jest (no Vitest) | El proyecto ya tiene Jest configurado; la migración está fuera de scope |
| React Hook Form | Rendimiento (uncontrolled), validación integrada, soporte para arrays dinámicos |
| Playwright para E2E | Definido en acuerdo con el equipo. Multi-browser, API moderna |

---

## Tareas

Ver [docs/tasks/README.md](tasks/README.md) para el listado completo de 19 tareas.

---

## Changelog

### 2026-04-14 — fix: CandidateRepositoryStub — count() añadido

- `CandidateRepositoryStub` no implementaba `count(): Promise<number>`, introducido al extender `CandidateRepository` con la funcionalidad de stats (Octavo Prompt)
- TypeScript rechazaba la asignación del stub en `create-candidate.use-case.test.ts`
- Solución: añadir `async count()` al stub; retorna `this._saved.length`
- 145 tests backend pasando, 39 tests frontend pasando

### 2026-04-14 — task-19 completada

- `DashboardPage` con encabezado "LTI — Sistema de Seguimiento de Talento" y `<Link>` a `/candidates/new`
- Botón visualmente destacado (fondo azul, estilo inline)
- 3 tests unitarios (renderiza título, renderiza botón, href correcto)
- `App.test.tsx` actualizado: busca `/LTI/i` en lugar de `/Dashboard/i`
- 30 tests frontend totales pasando

### 2026-04-14 — task-18 completada

- `AddCandidateForm` compone PersonalInfoSection, EducationSection, WorkExperienceSection, CvUploadInput
- Estados: loading (botón deshabilitado), success (mensaje + botones), error (banner descartable)
- `setError` propaga errores 400 de Zod a campos RHF
- Backend: `register-paths.js` resuelve aliases @modules/@contexts en runtime (tsconfig-paths)
- Backend: `start` script actualizado a `node -r ./register-paths.js dist/index.js`
- 5 tests E2E Playwright pasando (happy path, validación vacío, email inválido, añadir otro, volver dashboard)
- 27 tests unitarios frontend pasando

### 2026-04-14 — task-17 completada

- `candidate-api.service.ts` con `createCandidate(data, cvFile)` → Either<ApiError, CandidateResponse>
- FormData con education/workExperience serializados como JSON string; cv adjunto si no null
- Tipos `CreateCandidateFormData`, `CandidateResponse`, `ApiError`, `Either` en frontend
- 7 tests pasando (201, 400, 409, 500, cv en FormData, cv null, education JSON)
- 27 tests frontend totales

### 2026-04-14 — task-16 completada

- `CvUploadInput` con validación client-side de MIME type y tamaño (5 MB)
- Muestra nombre del archivo seleccionado; botón Limpiar para resetear
- 5 tests pasando (render, PDF válido, tipo inválido, tamaño excedido, limpiar)
- 20 tests frontend totales

### 2026-04-14 — task-15 completada

- `WorkExperienceSection` con `useFieldArray`, añadir/eliminar entradas, validación endDate > startDate
- endDate vacío se convierte a `undefined` (no string vacío) via `onChange` handler
- 5 tests pasando (estado vacío, añadir, eliminar, fecha inválida, endDate undefined)
- 15 tests frontend totales

### 2026-04-14 — task-14 completada

- `EducationSection` con `useFieldArray`, añadir/eliminar entradas, validación endDate > startDate
- Mensaje vacío "No hay formación añadida aún" cuando no hay entradas
- 4 tests pasando (estado vacío, añadir, eliminar, fecha inválida)

### 2026-04-14 — task-13 completada

- `candidate.types.ts` con `AddCandidateFormValues`, `EducationFormEntry`, `WorkExperienceFormEntry`
- `PersonalInfoSection` con Controller + validación RHF, aria-invalid, aria-describedby, layout responsive
- Fix: CSS imports en Jest requieren `moduleNameMapper` con `styleMock.js`
- Fix: `userEvent.setup()` no existe en v13 → usar `fireEvent` directamente
- 6 tests pasando (render, required, email pattern, submit válido)

### 2026-04-14 — task-12 completada

- `BrowserRouter` añadido en `index.tsx`; `App.tsx` usa `<Routes>/<Route>` con `/` → DashboardPage y `/candidates/new` → AddCandidatePage
- jest frontend configurado: `setupFiles` para polyfill TextEncoder, `setupFilesAfterEnv` para jest-dom
- 2 tests de rutas pasando (DashboardPage, AddCandidatePage)

### 2026-04-14 — task-11 completada

- `index.ts` refactorizado como composition root: CORS, JSON, urlencoded, uploads estáticos, candidateRouter, errorHandler
- Prisma singleton importado desde `@modules/database/prisma.client`, no instanciado en index
- Error handler genérico text/plain eliminado; reemplazado por task-10
- 145 tests pasando, build limpio

### 2026-04-14 — task-10 completada

- `errorHandler` en `modules/shared/infrastructure/`: mapea Zod→400, dominio→422, MulterError→400, P2002→409, desconocido→500
- Siempre responde JSON, loguea con `console.error`, nunca expone stack trace
- 8 tests unitarios cubriendo cada fila del mapa de errores
- 145 tests totales pasando

### 2026-04-14 — task-9 completada

- `CandidateController.create`: mapea request → Command → useCase → 201/422/next(err)
- `createCandidateRouter`: factory con cadena `uploadCv → validateRequest → controller.create`
- `toCandidateResponse`: serializa Candidate de dominio a JSON plano (sin exponer VOs)
- Tests Supertest: 7 casos (body válido, sin CV, con PDF, email duplicado, validación, relaciones, fechas inválidas)
- Fix: fileFilter lanza Error genérico; error handler debe detectarlo explícitamente para devolver 400
- 13 tests integración + 137 tests unitarios pasando

### 2026-04-13 — task-8 completada

- `candidate.schema.ts` con Zod: firstName/lastName requeridos, email validado, arrays con `z.preprocess(parseJsonArray)` para multipart
- `validate-request.middleware.ts` genérico: body inválido → `next({ status: 400, details })`, válido → `req.body = parsed`
- Fix: Zod v4 incompatible con TypeScript 4.9.5 → instalado `zod@3`
- Fix: `error.flatten()` no expone campos anidados en arrays → test usa `error.format()` para verificar campo `company`
- 137 tests pasando

### 2026-04-13 — task-7 completada

- `upload-cv.middleware.ts` con `diskStorage`, `fileFilter` (MIME: PDF y DOCX), límite 5 MB
- `fileFilter` exportado para testabilidad directa sin mocks de Express
- `uploads/` en `.gitignore` con `.gitkeep` commiteado
- 5 tests pasando (fileFilter PDF, DOCX, imagen rechazada, texto rechazado, MulterError LIMIT_FILE_SIZE)
- 122 tests totales pasando

### 2026-04-13 — task-6 completada

- `prisma.client.ts` singleton de `PrismaClient` en `modules/database/`
- `PrismaCandidateRepository` implementa `CandidateRepository` con mappers `toPersistence` / `toDomain`
- `P2002` capturado como `left('El email ya está registrado')`; otros errores de Prisma se relanzanrelanzados al error handler
- `prisma/schema.sqlite.prisma` + `generated/prisma-test-client` para tests de integración con SQLite
- `jest.integration.config.js` con global setup/teardown (crea y elimina `test-integration.db`)
- Fix: `instanceof` cruzado entre módulos Prisma reemplazado por `'code' in err && err.code === 'P2002'`
- Fix: `jest.config.js` raíz cambiado a `test/units` para no ejecutar tests de integración en `npm test`
- 5 tests de integración + 117 tests unitarios pasando

### 2026-04-13 — task-3 completada

- `CreateCandidateCommand` (tipo inmutable con todos los campos del candidato)
- `CreateCandidateUseCase` orquesta: Email VO → Education[] → WorkExperience[] → Candidate → save
- `CandidateRepositoryStub` en `test/stubs/` con `simulateError()` y `reset()` para tests
- Fix: ternario con `fromNullable` reemplazado por `if/else` explícito para que TypeScript pueda narrowear `Maybe<FvDate>`
- 117 tests pasando (20 nuevos en application layer)

### 2026-04-13 — task-2 completada

- Dominio puro implementado: `Email`, `CandidateId` (VOs), `Education`, `WorkExperience`, `Candidate` (entidades), `CandidateRepository` (puerto)
- `Candidate.reconstitute()` agregado para reconstruir desde persistencia sin re-validar
- `jest.config.js` testRegex corregido: solo archivos `*.test.ts` son suites (evita que helpers sean interpretados como tests)
- `nothing()` no acepta type arguments genéricos — se usa sin ellos, TypeScript infiere por unión discriminada
- 97 tests pasando (48 nuevos en domain layer)

### 2026-04-13 — task-1 completada

- `Object.freeze()` añadido a `left()` y `right()` para inmutabilidad real en runtime (readonly de TypeScript no es suficiente)
- `app.listen()` guardado con `require.main === module` para evitar `EADDRINUSE` en tests
- Configuración de path aliases (`@modules/*`, `@contexts/*`) en `tsconfig.json` y `jest.config.js`
- `tsconfig.test.json` creado para incluir `test/**/*.ts` sin contaminar el build de producción
- 49 tests pasando (Either: 16, Maybe: 14, FvDate: 15, app smoke test: 4)

### 2026-04-13 — Planificación inicial

- Creación del documento de US
- Definición de 15 tareas iniciales con arquitectura Express plana
- Decisión de cambiar a arquitectura Hexagonal (Ports & Adapters) + DDD según AGENTS.md
- Revisión a 19 tareas con las capas: domain, application, infrastructure
- Incorporación de wrappers Either, Maybe, FvDate como task-1 (fundamento)
- Confirmación del stack de tests: Jest + Supertest (backend), React Testing Library + Playwright (frontend)
- Aprobación de dependencias: zod, multer, cors (backend); react-router-dom, react-hook-form (frontend)
- Autorización para ejecutar migraciones Prisma
