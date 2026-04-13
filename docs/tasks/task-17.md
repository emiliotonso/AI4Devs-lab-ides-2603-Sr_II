# task-17: Frontend — Servicio API para comunicación con backend

**Área:** Frontend  
**Puntos:** 5  
**Prioridad:** 17  
**Estado:** ✅ Completada — Puente entre el formulario y el backend. Sin él no hay persistencia.

---

## Descripción

Crear el servicio que encapsula la llamada HTTP al backend: construcción del `FormData`, manejo de errores y tipado de la respuesta.

## Dependencias

### Debe finalizar antes de comenzar esta tarea
_Ninguna. Para pruebas end-to-end se necesita que task-11 esté completa._

### Tareas que deben comenzarse al finalizar esta
- **task-18** — La integración del formulario usa este servicio.

---

## Archivos a crear

```
frontend/src/
  services/
    candidate-api.service.ts
  types/
    candidate.types.ts          ← si no fue creado en task-13
```

## Criterios de aceptación

### `candidate-api.service.ts`
- [ ] Base URL desde `process.env.REACT_APP_API_URL` con fallback `http://localhost:3010`
- [ ] Función `createCandidate(data: CreateCandidateFormData, cvFile: File | null): Promise<Either<ApiError, CandidateResponse>>`
- [ ] Construye `FormData` con todos los campos
- [ ] `education` y `workExperience` serializados con `JSON.stringify`
- [ ] Si `cvFile` no es null, añade bajo key `cv`
- [ ] Response `201` → `right(candidate)`
- [ ] Response con error → `left({ error, details? })`
- [ ] Usa `Either` del módulo compartido (o un tipo equivalente en frontend)

### `candidate.types.ts`
- [ ] `CreateCandidateFormData`
- [ ] `CandidateResponse` (refleja lo que devuelve el backend)
- [ ] `ApiError` con `{ error: string; details?: Record<string, string[]> }`

### Tests (mock de `fetch`)
- [ ] Request 201 → retorna Right con candidato
- [ ] Request 400 con details → retorna Left con `{ error, details }`
- [ ] Request 409 → retorna Left con mensaje de email duplicado
- [ ] Request 500 → retorna Left con error genérico
- [ ] Con `cvFile` → `FormData` incluye el archivo bajo key `cv`
- [ ] Sin `cvFile` → `FormData` no incluye key `cv`
- [ ] `education` array → serializado como JSON string en `FormData`

## Notas técnicas

Usar `fetch` nativo. Retornar `Either` para que el componente no necesite `try/catch`.
