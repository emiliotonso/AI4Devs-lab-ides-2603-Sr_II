# task-7: Infrastructure — Multer Middleware para subida de CV

**Área:** Backend — `contexts/candidate/infrastructure/http/`  
**Puntos:** 3  
**Prioridad:** 7 — Habilita la carga de archivos CV. Requerido por el controller antes de que llegue la petición.  
**Estado:** ✅ Completada

---

## Descripción

Instalar `multer` y crear el middleware de subida de archivos, restringido a PDF y DOCX con tamaño máximo de 5 MB.

## Dependencias

### Debe finalizar antes de comenzar esta tarea
_Ninguna. Puede desarrollarse en paralelo._

### Tareas que deben comenzarse al finalizar esta
- **task-8** — El controller usa `uploadCv` como primer middleware de la cadena.

---

## Instalación

```bash
cd backend
npm install multer
npm install --save-dev @types/multer
```

## Estructura de archivos a crear

```
backend/src/contexts/candidate/infrastructure/http/
  upload-cv.middleware.ts

backend/uploads/
  .gitkeep

backend/test/units/contexts/candidate/infrastructure/http/
  upload-cv.middleware.test.ts
```

---

## Criterios de aceptación

- [ ] Exporta `uploadCv` como `multer().single('cv')`
- [ ] Solo acepta: `application/pdf` y `application/vnd.openxmlformats-officedocument.wordprocessingml.document`
- [ ] Tamaño máximo: 5 MB (5 × 1024 × 1024 bytes)
- [ ] Archivo con tipo no permitido → lanza `Error` con mensaje `'Tipo de archivo no permitido. Solo se aceptan PDF y DOCX.'`
- [ ] Nombre único: `${Date.now()}-${sanitizedOriginalName}`
- [ ] Destino: directorio `uploads/`
- [ ] Usa `diskStorage` (no `memoryStorage`)
- [ ] `uploads/` está en `.gitignore`; `.gitkeep` commiteado
- [ ] Tests cubren: tipo válido PDF, tipo válido DOCX, tipo inválido, tamaño excedido

## Notas técnicas

El `fileFilter` recibe la extensión/MIME del archivo. Validar por MIME type (no solo extensión) para evitar bypass con renombrado.
