# task-14: Frontend — Sección dinámica de Educación

**Área:** Frontend  
**Puntos:** 5  
**Prioridad:** 14  
**Estado:** ✅ Completada — Cubre el criterio de aceptación de captura de historial educativo.

---

## Descripción

Crear `EducationSection`: lista dinámica de entradas de formación académica integrada con React Hook Form `useFieldArray`.

## Dependencias

### Debe finalizar antes de comenzar esta tarea
- **task-13** — El `useForm` base y los tipos compartidos deben existir.

### Tareas que deben comenzarse al finalizar esta
- **task-18** — Integración del formulario completo.

---

## Archivos a crear

```
frontend/src/components/AddCandidateForm/
  EducationSection.tsx
```

## Criterios de aceptación

- [ ] Botón "Añadir educación" agrega una nueva entrada
- [ ] Cada entrada: `institution` (req), `title` (req), `startDate` (req), `endDate` (opcional)
- [ ] Botón "Eliminar" por entrada con `aria-label` descriptivo
- [ ] Sin entradas: mensaje "No hay formación añadida aún"
- [ ] `endDate` no puede ser anterior a `startDate` → error de validación
- [ ] Usa `useFieldArray({ control, name: 'education' })`
- [ ] Acepta `control` y `errors` del formulario padre

### Tests
- [ ] Renderiza mensaje vacío cuando no hay entradas
- [ ] Click en "Añadir educación" → aparece nueva entrada
- [ ] Click en "Eliminar" → entrada desaparece
- [ ] `endDate` < `startDate` → muestra error de validación
