# task-16: Frontend — Componente de carga de CV (PDF/DOCX)

**Área:** Frontend  
**Puntos:** 5  
**Prioridad:** 16  
**Estado:** ✅ Completada — Cubre el criterio de carga de documentos. Opcional para el candidato pero requerido por la US.

---

## Descripción

Crear `CvUploadInput`: componente controlado para seleccionar el CV con validación client-side de tipo y tamaño antes de que el archivo llegue al servidor.

## Dependencias

### Debe finalizar antes de comenzar esta tarea
_Ninguna. Puede desarrollarse en paralelo._

### Tareas que deben comenzarse al finalizar esta
- **task-18** — La integración del formulario completo incluye este componente.

---

## Archivos a crear

```
frontend/src/components/AddCandidateForm/
  CvUploadInput.tsx
```

## Criterios de aceptación

- [ ] Input `type="file"` con `accept=".pdf,.docx"`
- [ ] Al seleccionar, muestra nombre del archivo
- [ ] Botón para limpiar el archivo (vuelve a estado vacío)
- [ ] Campo opcional: formulario puede enviarse sin CV

### Validación (en `onChange`)
- [ ] Tipo no válido → "Solo se permiten archivos PDF o DOCX"
- [ ] Tamaño > 5 MB → "El archivo no debe superar 5 MB"
- [ ] Archivo inválido → llama `onChange(null)`

### Props
```typescript
interface CvUploadInputProps {
  onChange: (file: File | null) => void
  error?: string
}
```
- [ ] Llama `onChange(file)` con archivo válido
- [ ] Llama `onChange(null)` al limpiar o si inválido
- [ ] Muestra `error` prop si está presente

### Accesibilidad
- [ ] Label "Curriculum Vitae (PDF o DOCX, máx. 5 MB)"
- [ ] Errores con `aria-describedby`

### Tests
- [ ] Renderiza sin archivo seleccionado
- [ ] Seleccionar PDF válido → muestra nombre, llama `onChange(file)`
- [ ] Seleccionar archivo de tipo inválido → muestra error, llama `onChange(null)`
- [ ] Seleccionar archivo > 5 MB → muestra error, llama `onChange(null)`
- [ ] Click en limpiar → estado vacío, llama `onChange(null)`
