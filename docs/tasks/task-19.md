# task-19: Frontend — Botón "Añadir Candidato" en el Dashboard

**Área:** Frontend  
**Puntos:** 2  
**Prioridad:** 19 — Punto de entrada visual para el reclutador. La más simple; toda la lógica sustancial ya existe.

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

- [ ] Encabezado visible (ej: "LTI — Sistema de Seguimiento de Talento")
- [ ] Botón/enlace "Añadir Candidato" en área principal
- [ ] Navega a `/candidates/new` usando `<Link>` de React Router (no `<a>` nativo)
- [ ] Botón visualmente destacado
- [ ] Texto descriptivo (accesibilidad — no solo icono)
- [ ] TypeScript sin errores

### Tests
- [ ] Renderiza el título del dashboard
- [ ] Renderiza el botón "Añadir Candidato"
- [ ] El botón tiene `href` correcto hacia `/candidates/new`
