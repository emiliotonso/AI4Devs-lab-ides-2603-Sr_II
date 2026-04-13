import { Request, Response, NextFunction } from 'express'
import multer from 'multer'
import { errorHandler } from '@modules/shared/infrastructure/error-handler.middleware'

function makeRes(): { status: jest.Mock; json: jest.Mock } {
  const res = { status: jest.fn(), json: jest.fn() }
  res.status.mockReturnValue(res)
  return res
}

function makeReq(): Request { return {} as Request }
function makeNext(): NextFunction { return jest.fn() }

const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {})
afterAll(() => consoleSpy.mockRestore())

describe('errorHandler', () => {
  it('maps Zod validation error (status 400 + details) → 400 with details', () => {
    const res = makeRes()
    const err = { status: 400, details: { fieldErrors: { email: ['Invalid'] } } }

    errorHandler(err, makeReq(), res as unknown as Response, makeNext())

    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ error: 'Datos inválidos', details: err.details })
    )
  })

  it('maps domain Left error (status 422) → 422 with message', () => {
    const res = makeRes()
    const err = { status: 422, message: 'Email inválido' }

    errorHandler(err, makeReq(), res as unknown as Response, makeNext())

    expect(res.status).toHaveBeenCalledWith(422)
    expect(res.json).toHaveBeenCalledWith({ error: 'Email inválido' })
  })

  it('maps MulterError LIMIT_FILE_SIZE → 400 with size message', () => {
    const res = makeRes()
    const err = new multer.MulterError('LIMIT_FILE_SIZE')

    errorHandler(err, makeReq(), res as unknown as Response, makeNext())

    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith({ error: 'El archivo supera el tamaño máximo de 5 MB.' })
  })

  it('maps MulterError LIMIT_UNEXPECTED_FILE → 400 with field message', () => {
    const res = makeRes()
    const err = new multer.MulterError('LIMIT_UNEXPECTED_FILE')

    errorHandler(err, makeReq(), res as unknown as Response, makeNext())

    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith({ error: 'Campo de archivo inesperado.' })
  })

  it('maps fileFilter Error with tipo message → 400', () => {
    const res = makeRes()
    const err = new Error('Tipo de archivo no permitido. Solo se aceptan PDF y DOCX.')

    errorHandler(err, makeReq(), res as unknown as Response, makeNext())

    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith({
      error: 'Tipo de archivo no permitido. Solo se aceptan PDF y DOCX.',
    })
  })

  it('maps Prisma P2002 error → 409', () => {
    const res = makeRes()
    const err = Object.assign(new Error('Unique constraint'), { code: 'P2002' })

    errorHandler(err, makeReq(), res as unknown as Response, makeNext())

    expect(res.status).toHaveBeenCalledWith(409)
    expect(res.json).toHaveBeenCalledWith({ error: 'El email ya está registrado en el sistema.' })
  })

  it('maps unknown error → 500 without internal details', () => {
    const res = makeRes()
    const err = new Error('Something unexpected happened internally')

    errorHandler(err, makeReq(), res as unknown as Response, makeNext())

    expect(res.status).toHaveBeenCalledWith(500)
    const body = res.json.mock.calls[0][0] as { error: string }
    expect(body.error).toBe('Error interno del servidor.')
    expect(JSON.stringify(body)).not.toContain('unexpected')
  })

  it('logs every error with console.error', () => {
    const res = makeRes()
    const err = new Error('log me')

    errorHandler(err, makeReq(), res as unknown as Response, makeNext())

    expect(consoleSpy).toHaveBeenCalledWith(err)
  })
})
