# task-15: Frontend — Sección dinámica de Experiencia Laboral

**Área:** Frontend  
**Puntos:** 5  
**Prioridad:** 15  
**Estado:** ✅ Completada — Cubre el criterio de aceptación de captura de experiencia laboral.

---

## Descripción

Crear `WorkExperienceSection`: lista dinámica de entradas de experiencia laboral integrada con React Hook Form `useFieldArray`.

## Dependencias

### Debe finalizar antes de comenzar esta tarea
- **task-13** — El `useForm` base y los tipos compartidos deben existir.

### Tareas que deben comenzarse al finalizar esta
- **task-18** — Integración del formulario completo.

---

## Archivos a crear

```
frontend/src/components/AddCandidateForm/
  WorkExperienceSection.tsx
```

## Criterios de aceptación

- [ ] Botón "Añadir experiencia" agrega una nueva entrada
- [ ] Cada entrada: `company` (req), `position` (req), `description` (opcional), `startDate` (req), `endDate` (opcional — vacío = empleo actual)
- [ ] Botón "Eliminar" por entrada con `aria-label` descriptivo
- [ ] Sin entradas: mensaje "No hay experiencia laboral añadida aún"
- [ ] `endDate` no puede ser anterior a `startDate` → error de validación
- [ ] `endDate` vacío se envía como `undefined` (no string vacío)
- [ ] Usa `useFieldArray({ control, name: 'workExperience' })`

### Tests
- [ ] Renderiza mensaje vacío cuando no hay entradas
- [ ] Click en "Añadir experiencia" → aparece nueva entrada
- [ ] Click en "Eliminar" → entrada desaparece
- [ ] `endDate` < `startDate` → error de validación
- [ ] `endDate` vacío → valor `undefined` en el array
