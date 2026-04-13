import { FvDate } from '@modules/shared/domain/fv-date'
import { isLeft, isRight } from '@modules/shared/domain/either'

describe('FvDate', () => {
  describe('FvDate.of()', () => {
    it('crea FvDate desde un string ISO válido', () => {
      const result = FvDate.of('2024-01-15')
      expect(isRight(result)).toBe(true)
    })

    it('crea FvDate desde un objeto Date válido', () => {
      const result = FvDate.of(new Date('2024-01-15'))
      expect(isRight(result)).toBe(true)
    })

    it('retorna Left para string no válido', () => {
      const result = FvDate.of('no-es-fecha')
      expect(isLeft(result)).toBe(true)
    })

    it('retorna Left para string vacío', () => {
      const result = FvDate.of('')
      expect(isLeft(result)).toBe(true)
    })

    it('Left contiene un mensaje de error no vacío', () => {
      const result = FvDate.of('invalida')
      if (isLeft(result)) {
        expect(typeof result.left).toBe('string')
        expect(result.left.length).toBeGreaterThan(0)
      }
    })

    it('no muta el Date original pasado como parámetro', () => {
      const original = new Date('2024-06-15')
      const originalTime = original.getTime()
      FvDate.of(original)
      expect(original.getTime()).toBe(originalTime)
    })
  })

  describe('toISOString()', () => {
    it('retorna la representación ISO del Date', () => {
      const result = FvDate.of('2024-01-15T00:00:00.000Z')
      if (isRight(result)) {
        expect(result.right.toISOString()).toBe('2024-01-15T00:00:00.000Z')
      }
    })
  })

  describe('toDate()', () => {
    it('retorna una copia del Date interno (inmutabilidad)', () => {
      const result = FvDate.of('2024-01-15')
      if (isRight(result)) {
        const date1 = result.right.toDate()
        const date2 = result.right.toDate()
        expect(date1).not.toBe(date2)
        expect(date1.getTime()).toBe(date2.getTime())
      }
    })

    it('mutar el Date retornado no afecta al FvDate', () => {
      const result = FvDate.of('2024-01-15T00:00:00.000Z')
      if (isRight(result)) {
        const date = result.right.toDate()
        date.setFullYear(1999)
        expect(result.right.toISOString()).toBe('2024-01-15T00:00:00.000Z')
      }
    })
  })

  describe('isBefore()', () => {
    it('retorna true cuando la fecha es anterior a otra', () => {
      const earlier = FvDate.of('2024-01-01')
      const later = FvDate.of('2024-12-31')
      if (isRight(earlier) && isRight(later)) {
        expect(earlier.right.isBefore(later.right)).toBe(true)
      }
    })

    it('retorna false cuando la fecha es posterior a otra', () => {
      const earlier = FvDate.of('2024-01-01')
      const later = FvDate.of('2024-12-31')
      if (isRight(earlier) && isRight(later)) {
        expect(later.right.isBefore(earlier.right)).toBe(false)
      }
    })

    it('retorna false para fechas iguales', () => {
      const date1 = FvDate.of('2024-06-15T00:00:00.000Z')
      const date2 = FvDate.of('2024-06-15T00:00:00.000Z')
      if (isRight(date1) && isRight(date2)) {
        expect(date1.right.isBefore(date2.right)).toBe(false)
      }
    })
  })

  describe('isAfter()', () => {
    it('retorna true cuando la fecha es posterior a otra', () => {
      const earlier = FvDate.of('2024-01-01')
      const later = FvDate.of('2024-12-31')
      if (isRight(earlier) && isRight(later)) {
        expect(later.right.isAfter(earlier.right)).toBe(true)
      }
    })

    it('retorna false cuando la fecha es anterior a otra', () => {
      const earlier = FvDate.of('2024-01-01')
      const later = FvDate.of('2024-12-31')
      if (isRight(earlier) && isRight(later)) {
        expect(earlier.right.isAfter(later.right)).toBe(false)
      }
    })

    it('retorna false para fechas iguales', () => {
      const date1 = FvDate.of('2024-06-15T00:00:00.000Z')
      const date2 = FvDate.of('2024-06-15T00:00:00.000Z')
      if (isRight(date1) && isRight(date2)) {
        expect(date1.right.isAfter(date2.right)).toBe(false)
      }
    })
  })

  describe('equals()', () => {
    it('retorna true para la misma fecha', () => {
      const date1 = FvDate.of('2024-06-15T00:00:00.000Z')
      const date2 = FvDate.of('2024-06-15T00:00:00.000Z')
      if (isRight(date1) && isRight(date2)) {
        expect(date1.right.equals(date2.right)).toBe(true)
      }
    })

    it('retorna false para fechas distintas', () => {
      const date1 = FvDate.of('2024-01-01')
      const date2 = FvDate.of('2024-12-31')
      if (isRight(date1) && isRight(date2)) {
        expect(date1.right.equals(date2.right)).toBe(false)
      }
    })

    it('equals es simétrico', () => {
      const date1 = FvDate.of('2024-06-15T00:00:00.000Z')
      const date2 = FvDate.of('2024-06-15T00:00:00.000Z')
      if (isRight(date1) && isRight(date2)) {
        expect(date1.right.equals(date2.right)).toBe(date2.right.equals(date1.right))
      }
    })
  })
})
