import { Education } from '@contexts/candidate/domain/education.entity'
import { isLeft, isRight } from '@modules/shared/domain/either'
import { nothing, just } from '@modules/shared/domain/maybe'
import { mkDate } from './helpers'

const START = mkDate('2020-01-01')
const END   = mkDate('2022-12-31')
const SAME  = mkDate('2020-01-01')

describe('Education', () => {
  describe('Education.create() — casos válidos', () => {
    it('crea educación con endDate válida', () => {
      const result = Education.create({
        institution: 'Universidad Politécnica',
        title:       'Ingeniería Informática',
        startDate:   START,
        endDate:     just(END),
      })
      expect(isRight(result)).toBe(true)
    })

    it('crea educación sin endDate (en curso)', () => {
      const result = Education.create({
        institution: 'Universidad Politécnica',
        title:       'Máster en IA',
        startDate:   START,
        endDate:     nothing(),
      })
      expect(isRight(result)).toBe(true)
    })

    it('expone los valores correctamente', () => {
      const result = Education.create({
        institution: 'MIT',
        title:       'Computer Science',
        startDate:   START,
        endDate:     just(END),
      })
      if (isRight(result)) {
        expect(result.right.institution).toBe('MIT')
        expect(result.right.title).toBe('Computer Science')
      }
    })
  })

  describe('Education.create() — invariantes de negocio', () => {
    it('rechaza institución vacía', () => {
      const result = Education.create({
        institution: '',
        title:       'Título',
        startDate:   START,
        endDate:     nothing(),
      })
      expect(isLeft(result)).toBe(true)
      if (isLeft(result)) expect(result.left).toBe('La institución es requerida')
    })

    it('rechaza institución solo con espacios', () => {
      const result = Education.create({
        institution: '   ',
        title:       'Título',
        startDate:   START,
        endDate:     nothing(),
      })
      expect(isLeft(result)).toBe(true)
    })

    it('rechaza título vacío', () => {
      const result = Education.create({
        institution: 'Universidad',
        title:       '',
        startDate:   START,
        endDate:     nothing(),
      })
      expect(isLeft(result)).toBe(true)
      if (isLeft(result)) expect(result.left).toBe('El título es requerido')
    })

    it('rechaza endDate anterior a startDate', () => {
      const result = Education.create({
        institution: 'Universidad',
        title:       'Título',
        startDate:   END,
        endDate:     just(START),
      })
      expect(isLeft(result)).toBe(true)
      if (isLeft(result)) expect(result.left).toBe('La fecha de fin debe ser posterior a la fecha de inicio')
    })

    it('rechaza endDate igual a startDate', () => {
      const result = Education.create({
        institution: 'Universidad',
        title:       'Título',
        startDate:   START,
        endDate:     just(SAME),
      })
      expect(isLeft(result)).toBe(true)
    })
  })
})
