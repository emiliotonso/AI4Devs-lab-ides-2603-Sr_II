# task-10: Infrastructure — Global Error Handler Middleware

**Área:** Backend — `modules/shared/infrastructure/`  
**Puntos:** 5  
**Prioridad:** 10  
**Estado:** ✅ Completada — Garantiza que todos los errores del sistema producen respuestas JSON consistentes. Sin él los errores llegan al frontend como HTML o mensajes opacos.

---

## Descripción

Crear el middleware de error global que mapea los tipos de error conocidos (Zod, Multer, Prisma, dominio) a respuestas HTTP con códigos y body JSON consistentes. Es el único lugar con `try/catch` o manejo de errores en la capa de infrastructure compartida.

## Dependencias

### Debe finalizar antes de comenzar esta tarea
_Ninguna. Puede desarrollarse en paralelo._

### Tareas que deben comenzarse al finalizar esta
- **task-11** — Se registra como último middleware en `index.ts`.

---

## Estructura de archivos a crear

```
backend/src/modules/shared/infrastructure/
  error-handler.middleware.ts

backend/test/units/modules/shared/infrastructure/
  error-handler.middleware.test.ts
```

---

## Mapa de errores → HTTP

| Condición | Status | Body |
|-----------|--------|------|
| `err.status === 400` + `err.details` (Zod) | 400 | `{ error: 'Datos inválidos', details }` |
| `err.status === 422` (dominio Left) | 422 | `{ error: err.message }` |
| `MulterError` `LIMIT_FILE_SIZE` | 400 | `{ error: 'El archivo supera el tamaño máximo de 5 MB.' }` |
| `MulterError` `LIMIT_UNEXPECTED_FILE` | 400 | `{ error: 'Campo de archivo inesperado.' }` |
| `Error` con mensaje de tipo de archivo | 400 | `{ error: err.message }` |
| `PrismaClientKnownRequestError` P2002 | 409 | `{ error: 'El email ya está registrado en el sistema.' }` |
| Cualquier otro error | 500 | `{ error: 'Error interno del servidor.' }` |

---

## Criterios de aceptación

- [ ] Firma correcta: `(err, req, res, next)` — Express reconoce los error handlers por los 4 parámetros
- [ ] Siempre responde con `Content-Type: application/json`
- [ ] Reemplaza el handler genérico actual de `index.ts` (que responde `text/plain`)
- [ ] Stack trace nunca se expone en la response
- [ ] Todos los errores se loguean con `console.error` antes de responder
- [ ] Tests cubren cada fila de la tabla de mapeo
- [ ] Test con error desconocido → 500 sin exponer detalles internos
