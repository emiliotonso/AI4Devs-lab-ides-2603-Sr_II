# task-12: Frontend — React Router y estructura de rutas

**Área:** Frontend  
**Puntos:** 3  
**Prioridad:** 12 — Base de navegación del frontend. Sin rutas no existe estructura donde montar ningún componente.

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
