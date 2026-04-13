# task-11: Infrastructure — Wiring index.ts + CORS + Archivos estáticos

**Área:** Backend — `src/`  
**Puntos:** 3  
**Prioridad:** 11  
**Estado:** ✅ Completada — Conecta todos los componentes del backend en la aplicación Express. Sin este paso el servidor no funciona end-to-end.

---

## Descripción

Refactorizar `index.ts` para registrar CORS, middlewares de body parsing, el router de candidatos y el error handler global. Mover el singleton de Prisma al módulo correspondiente.

## Dependencias

### Debe finalizar antes de comenzar esta tarea
- **task-9** — El `CandidateController` y `createCandidateRouter` deben existir.
- **task-10** — El `errorHandlerMiddleware` debe estar disponible.

### Tareas que deben comenzarse al finalizar esta
_Backend completado. Habilita pruebas end-to-end con el frontend (task-18)._

---

## Instalación

```bash
cd backend
npm install cors
npm install --save-dev @types/cors
```

## Archivos a modificar/crear

- `backend/src/index.ts` (refactorizar)

---

## Criterios de aceptación

```typescript
// Orden de registro en index.ts:
app.use(cors({ origin: process.env.CORS_ORIGIN ?? 'http://localhost:3000' }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static('uploads'))
app.use('/candidates', candidateRouter)
app.use(errorHandlerMiddleware)   // ÚLTIMO
```

- [ ] `prismaClient` importado desde `@modules/database/prisma.client`
- [ ] Toda la composición del grafo de dependencias ocurre en `index.ts` (composition root)
- [ ] El servidor arranca en el puerto `process.env.PORT ?? 3010`
- [ ] `GET /` sigue respondiendo `Hola LTI!` (smoke test)
- [ ] `app` exportado (necesario para Supertest en tests)
- [ ] El error handler genérico previo (`text/plain`) es eliminado y reemplazado por task-10

## Notas técnicas

`index.ts` es el **composition root**: es el único lugar donde se instancian las clases concretas y se inyectan las dependencias. Ningún otro módulo debe hacer `new PrismaCandidateRepository()` directamente.
