import { WorkExperience } from '@contexts/candidate/domain/work-experience.entity'
import { isLeft, isRight } from '@modules/shared/domain/either'
import { nothing, just } from '@modules/shared/domain/maybe'
import { mkDate } from './helpers'

const START = mkDate('2019-03-01')
const END   = mkDate('2023-06-30')

describe('WorkExperience', () => {
  describe('WorkExperience.create() — casos válidos', () => {
    it('crea experiencia con endDate válida', () => {
      const result = WorkExperience.create({
        company:     'Acme Corp',
        position:    'Developer',
        description: nothing(),
        startDate:   START,
        endDate:     just(END),
      })
      expect(isRight(result)).toBe(true)
    })

    it('crea experiencia sin endDate (empleo actual)', () => {
      const result = WorkExperience.create({
        company:     'Acme Corp',
        position:    'Senior Developer',
        description: nothing(),
        startDate:   START,
        endDate:     nothing(),
      })
      expect(isRight(result)).toBe(true)
    })

    it('crea experiencia con descripción opcional', () => {
      const result = WorkExperience.create({
        company:     'Acme Corp',
        position:    'Developer',
        description: just('Desarrollé microservicios en Node.js'),
        startDate:   START,
        endDate:     just(END),
      })
      expect(isRight(result)).toBe(true)
      if (isRight(result)) {
        const desc = result.right.description
        expect(desc._tag).toBe('Just')
      }
    })

    it('expone los valores correctamente', () => {
      const result = WorkExperience.create({
        company:     'Google',
        position:    'SWE',
        description: nothing(),
        startDate:   START,
        endDate:     nothing(),
      })
      if (isRight(result)) {
        expect(result.right.company).toBe('Google')
        expect(result.right.position).toBe('SWE')
      }
    })
  })

  describe('WorkExperience.create() — invariantes de negocio', () => {
    it('rechaza empresa vacía', () => {
      const result = WorkExperience.create({
        company:     '',
        position:    'Developer',
        description: nothing(),
        startDate:   START,
        endDate:     nothing(),
      })
      expect(isLeft(result)).toBe(true)
      if (isLeft(result)) expect(result.left).toBe('La empresa es requerida')
    })

    it('rechaza cargo vacío', () => {
      const result = WorkExperience.create({
        company:     'Empresa',
        position:    '',
        description: nothing(),
        startDate:   START,
        endDate:     nothing(),
      })
      expect(isLeft(result)).toBe(true)
      if (isLeft(result)) expect(result.left).toBe('El cargo es requerido')
    })

    it('rechaza endDate anterior a startDate', () => {
      const result = WorkExperience.create({
        company:     'Empresa',
        position:    'Dev',
        description: nothing(),
        startDate:   END,
        endDate:     just(START),
      })
      expect(isLeft(result)).toBe(true)
      if (isLeft(result)) expect(result.left).toBe('La fecha de fin debe ser posterior a la fecha de inicio')
    })

    it('rechaza endDate igual a startDate', () => {
      const sameDate = mkDate('2020-01-01')
      const result = WorkExperience.create({
        company:     'Empresa',
        position:    'Dev',
        description: nothing(),
        startDate:   sameDate,
        endDate:     just(mkDate('2020-01-01')),
      })
      expect(isLeft(result)).toBe(true)
    })
  })
})
