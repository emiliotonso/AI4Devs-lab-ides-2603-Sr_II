import { Request } from 'express'
import { fileFilter } from '@contexts/candidate/infrastructure/http/upload-cv.middleware'
import { MulterError } from 'multer'

function makeReq(): Request {
  return {} as unknown as Request
}

function makeFile(mimetype: string): Express.Multer.File {
  return { mimetype, originalname: 'test.pdf' } as Express.Multer.File
}

describe('uploadCv fileFilter', () => {
  it('accepts application/pdf', (done) => {
    fileFilter(makeReq(), makeFile('application/pdf'), (err, accept) => {
      expect(err).toBeNull()
      expect(accept).toBe(true)
      done()
    })
  })

  it('accepts application/vnd.openxmlformats-officedocument.wordprocessingml.document (DOCX)', (done) => {
    fileFilter(
      makeReq(),
      makeFile('application/vnd.openxmlformats-officedocument.wordprocessingml.document'),
      (err, accept) => {
        expect(err).toBeNull()
        expect(accept).toBe(true)
        done()
      }
    )
  })

  it('rejects image/jpeg with correct error message', (done) => {
    fileFilter(makeReq(), makeFile('image/jpeg'), (err) => {
      expect(err).toBeInstanceOf(Error)
      expect((err as Error).message).toBe(
        'Tipo de archivo no permitido. Solo se aceptan PDF y DOCX.'
      )
      done()
    })
  })

  it('rejects text/plain with correct error message', (done) => {
    fileFilter(makeReq(), makeFile('text/plain'), (err) => {
      expect(err).toBeInstanceOf(Error)
      expect((err as Error).message).toBe(
        'Tipo de archivo no permitido. Solo se aceptan PDF y DOCX.'
      )
      done()
    })
  })
})

describe('uploadCv size limit', () => {
  it('multer limit error LIMIT_FILE_SIZE has correct code', () => {
    // Verify the error class that multer would produce for oversized files
    const err = new MulterError('LIMIT_FILE_SIZE')
    expect(err.code).toBe('LIMIT_FILE_SIZE')
    expect(err).toBeInstanceOf(MulterError)
  })
})
