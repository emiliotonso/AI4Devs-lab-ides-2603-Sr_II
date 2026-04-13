# task-18: Frontend — Integración del formulario completo con API y estados de UI

**Área:** Frontend  
**Puntos:** 8  
**Prioridad:** 18  
**Estado:** ✅ Completada — Ensambla todas las piezas del frontend y cierra el flujo completo end-to-end.

---

## Descripción

Componer `AddCandidateForm` con todas las secciones, conectarlo al servicio API y gestionar los estados de UI: loading, success y error. Incluye los tests E2E con Playwright.

## Dependencias

### Debe finalizar antes de comenzar esta tarea
- **task-13** — PersonalInfoSection
- **task-14** — EducationSection
- **task-15** — WorkExperienceSection
- **task-16** — CvUploadInput
- **task-17** — Servicio API

### Tareas que deben comenzarse al finalizar esta
_Última tarea funcional de la US._

---

## Archivos a crear/modificar

```
frontend/src/components/AddCandidateForm/
  AddCandidateForm.tsx

frontend/src/pages/
  AddCandidatePage.tsx   ← reemplaza placeholder de task-12

frontend/e2e/
  add-candidate.spec.ts  ← tests Playwright
```

## Instalación E2E

```bash
cd frontend
npm install --save-dev @playwright/test
npx playwright install chromium
```

---

## Criterios de aceptación

### Composición
- [ ] Renderiza en orden: `PersonalInfoSection`, `EducationSection`, `WorkExperienceSection`, `CvUploadInput`, botón submit
- [ ] Un único `useForm` pasa `control` y `errors` a cada sección
- [ ] `cvFile: File | null` en `useState`

### Loading
- [ ] Botón "Añadir Candidato" deshabilitado con spinner durante el envío
- [ ] No se puede enviar múltiples veces simultáneamente

### Éxito (201)
- [ ] Mensaje: "El candidato ha sido añadido exitosamente al sistema."
- [ ] Botón "Añadir otro candidato" → resetea formulario
- [ ] Botón "Volver al Dashboard" → navega a `/`
- [ ] Focus va al mensaje de confirmación

### Error general (red o 5xx)
- [ ] Banner de error con mensaje del backend
- [ ] Formulario editable para reintentar
- [ ] Banner descartable

### Errores de validación (400 con `details`)
- [ ] `setError` marca los campos correspondientes

### Tests E2E (Playwright — contra servidor real o MSW)
- [ ] Flujo completo happy path: llenar formulario → submit → mensaje de éxito
- [ ] Submit con campos requeridos vacíos → mensajes de error visibles
- [ ] Submit con email inválido → error en campo email
- [ ] Subir archivo no PDF/DOCX → error de tipo de archivo
- [ ] Error de servidor (mock 500) → banner de error visible
- [ ] "Añadir otro candidato" → formulario limpio

### Accesibilidad y responsividad
- [ ] Usable en 320px de ancho mínimo
- [ ] Compatible Chrome, Firefox, Safari

## Notas técnicas

Para E2E, usar Mock Service Worker (MSW) o levantar el backend en modo test contra SQLite. Las fechas de `input[type=date]` retornan `YYYY-MM-DD`; el backend acepta este formato en el schema Zod.
