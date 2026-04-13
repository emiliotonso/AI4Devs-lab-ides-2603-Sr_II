# task-19: Frontend — Botón "Añadir Candidato" en el Dashboard

**Área:** Frontend  
**Puntos:** 2  
**Prioridad:** 19 — Punto de entrada visual para el reclutador. La más simple; toda la lógica sustancial ya existe.  
**Estado:** ✅ Completada

---

## Descripción

Implementar el dashboard con el botón de entrada al formulario de añadir candidato.

## Dependencias

### Debe finalizar antes de comenzar esta tarea
- **task-12** — La ruta `/candidates/new` debe estar definida.

### Tareas que deben comenzarse al finalizar esta
_Ninguna. Última tarea de la US._

---

## Archivos a modificar

```
frontend/src/pages/DashboardPage.tsx
```

## Criterios de aceptación

- [x] Encabezado visible (ej: "LTI — Sistema de Seguimiento de Talento")
- [x] Botón/enlace "Añadir Candidato" en área principal
- [x] Navega a `/candidates/new` usando `<Link>` de React Router (no `<a>` nativo)
- [x] Botón visualmente destacado
- [x] Texto descriptivo (accesibilidad — no solo icono)
- [x] TypeScript sin errores

### Tests
- [x] Renderiza el título del dashboard
- [x] Renderiza el botón "Añadir Candidato"
- [x] El botón tiene `href` correcto hacia `/candidates/new`
