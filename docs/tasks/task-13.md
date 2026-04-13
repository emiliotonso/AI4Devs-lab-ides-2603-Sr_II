# task-13: Frontend — Sección de datos personales del formulario

**Área:** Frontend  
**Puntos:** 8  
**Prioridad:** 13 — Núcleo del formulario. Contiene los campos obligatorios y establece el `useForm` que comparten las demás secciones.

---

## Descripción

Crear `PersonalInfoSection` con campos de datos personales, validación client-side, mensajes de error accesibles y los tipos TypeScript compartidos del formulario.

## Dependencias

### Debe finalizar antes de comenzar esta tarea
_Ninguna._

### Tareas que deben comenzarse al finalizar esta
- **task-14** — Sección de Educación se integra en el mismo `useForm`.
- **task-15** — Sección de Experiencia Laboral, ídem.
- **task-18** — Integración del formulario completo.

---

## Instalación

```bash
cd frontend
npm install react-hook-form
```

## Estructura de archivos a crear

```
frontend/src/
  types/
    candidate.types.ts
  components/AddCandidateForm/
    PersonalInfoSection.tsx
    PersonalInfoSection.css
```

## Criterios de aceptación

### Campos
- [ ] `firstName` — requerido, label "Nombre"
- [ ] `lastName` — requerido, label "Apellido"
- [ ] `email` — requerido, validación formato, label "Correo electrónico"
- [ ] `phone` — opcional, label "Teléfono"
- [ ] `address` — opcional, label "Dirección"

### Validación
- [ ] Campos requeridos vacíos al submit: "Este campo es obligatorio"
- [ ] Email inválido: "Introduce un correo electrónico válido"
- [ ] Errores debajo del campo, activados en blur o submit

### Accesibilidad
- [ ] `<label htmlFor>` en cada input
- [ ] Errores con `aria-describedby`
- [ ] Inputs inválidos con `aria-invalid="true"`

### Props
- [ ] Acepta `control` y `errors` de React Hook Form del padre
- [ ] Layout responsivo: 1 columna en móvil, 2 en desktop

### Tests
- [ ] Renderiza todos los campos
- [ ] Muestra error "Este campo es obligatorio" en `firstName` al hacer submit vacío
- [ ] Muestra error de email con valor inválido
- [ ] No muestra errores con datos válidos
