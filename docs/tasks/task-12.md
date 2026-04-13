# task-12: Frontend — React Router y estructura de rutas

**Área:** Frontend  
**Puntos:** 3  
**Prioridad:** 12  
**Estado:** ✅ Completada

---

## Problemas encontrados y soluciones

### P1: `ReferenceError: TextEncoder is not defined` al importar react-router-dom v7
**Causa:** React Router v7 usa `TextEncoder` internamente. jsdom no lo incluye.  
**Solución:** Archivo `setup.ts` (en `setupFiles`) que polyfilla `TextEncoder`/`TextDecoder` desde Node.js `util`.

### P2: `@testing-library/jest-dom` falla con `expect is not defined` en `setupFiles`
**Causa:** `setupFiles` corre antes de que Jest registre `expect`. El import de `jest-dom` llama `expect.extend()` inmediatamente.  
**Solución:** Mover el import de `@testing-library/jest-dom` a `setupFilesAfterEnv` en un archivo separado `setup-after-env.ts`.

### P3: `setupFilesAfterFramework` no es una clave válida de Jest
**Causa:** Error tipográfico. La clave correcta de Jest es `setupFilesAfterEnv`.  
**Solución:** Usar `setupFilesAfterEnv` en `jest.config.js`. — Base de navegación del frontend. Sin rutas no existe estructura donde montar ningún componente.

---

## Descripción

Instalar React Router DOM v6, definir las rutas de la aplicación y crear páginas placeholder.

## Dependencias

### Debe finalizar antes de comenzar esta tarea
_Ninguna. Puede iniciarse en paralelo con las tareas de backend._

### Tareas que deben comenzarse al finalizar esta
- **task-13** — La sección de datos personales se monta en `AddCandidatePage`.
- **task-19** — El botón del dashboard requiere que la ruta `/candidates/new` exista.

---

## Instalación

```bash
cd frontend
npm install react-router-dom
```

## Estructura de archivos a crear

```
frontend/src/
  pages/
    DashboardPage.tsx
    AddCandidatePage.tsx
  App.tsx              ← modificar
  index.tsx            ← modificar
```

## Criterios de aceptación

- [ ] `<BrowserRouter>` envuelve `<App>` en `index.tsx`
- [ ] `App.tsx` define: `/` → `<DashboardPage>`, `/candidates/new` → `<AddCandidatePage>`
- [ ] Navegar a `/candidates/new` no da 404 (React Router lo maneja en el cliente)
- [ ] Usa React Router v6 (`<Routes>` + `<Route>`) — no API de v5
- [ ] TypeScript sin errores de compilación
