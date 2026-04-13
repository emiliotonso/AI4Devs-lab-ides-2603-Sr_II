import { Request, Response, NextFunction } from 'express'
import multer from 'multer'

const FILE_TYPE_ERROR_MESSAGE = 'Tipo de archivo no permitido. Solo se aceptan PDF y DOCX.'

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  console.error(err)

  // Multer errors
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      res.status(400).json({ error: 'El archivo supera el tamaño máximo de 5 MB.' })
      return
    }
    if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      res.status(400).json({ error: 'Campo de archivo inesperado.' })
      return
    }
  }

  // File type rejection from fileFilter
  if (err instanceof Error && err.message === FILE_TYPE_ERROR_MESSAGE) {
    res.status(400).json({ error: err.message })
    return
  }

  const e = err as Record<string, unknown>

  // Zod validation errors (set by validateRequest)
  if (e.status === 400 && e.details !== undefined) {
    res.status(400).json({ error: 'Datos inválidos', details: e.details })
    return
  }

  // Domain Left errors (set by controller)
  if (e.status === 422) {
    res.status(422).json({ error: e.message ?? 'Error de validación de dominio.' })
    return
  }

  // Prisma P2002 (duplicate email) — should be caught at repo level, but just in case
  if (
    err instanceof Error &&
    'code' in err &&
    (err as { code: string }).code === 'P2002'
  ) {
    res.status(409).json({ error: 'El email ya está registrado en el sistema.' })
    return
  }

  // Unknown error
  res.status(500).json({ error: 'Error interno del servidor.' })
}
