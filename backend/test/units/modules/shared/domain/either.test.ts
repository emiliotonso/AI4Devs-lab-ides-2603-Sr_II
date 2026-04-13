import { Either, left, right, isLeft, isRight } from '@modules/shared/domain/either'

describe('Either', () => {
  describe('left()', () => {
    it('crea un Left con el valor dado', () => {
      const result = left('error')
      expect(result._tag).toBe('Left')
      expect(result.left).toBe('error')
    })

    it('isLeft retorna true para Left', () => {
      expect(isLeft(left('error'))).toBe(true)
    })

    it('isRight retorna false para Left', () => {
      expect(isRight(left('error'))).toBe(false)
    })

    it('preserva el tipo del valor', () => {
      const result = left(42)
      expect(result.left).toBe(42)
    })
  })

  describe('right()', () => {
    it('crea un Right con el valor dado', () => {
      const result = right(42)
      expect(result._tag).toBe('Right')
      expect(result.right).toBe(42)
    })

    it('isRight retorna true para Right', () => {
      expect(isRight(right(42))).toBe(true)
    })

    it('isLeft retorna false para Right', () => {
      expect(isLeft(right(42))).toBe(false)
    })

    it('preserva el tipo del valor', () => {
      const result = right('success')
      expect(result.right).toBe('success')
    })
  })

  describe('narrowing de tipos', () => {
    it('narrows correctamente a Left', () => {
      const e: Either<string, number> = left('error')
      if (isLeft(e)) {
        expect(e.left).toBe('error')
      } else {
        fail('Debería ser Left')
      }
    })

    it('narrows correctamente a Right', () => {
      const e: Either<string, number> = right(42)
      if (isRight(e)) {
        expect(e.right).toBe(42)
      } else {
        fail('Debería ser Right')
      }
    })

    it('permite usar left y right en un mismo flujo discriminado', () => {
      const parse = (input: string): Either<string, number> => {
        const n = Number(input)
        return isNaN(n) ? left(`'${input}' no es un número`) : right(n)
      }

      const ok = parse('42')
      const fail_ = parse('abc')

      expect(isRight(ok)).toBe(true)
      expect(isLeft(fail_)).toBe(true)
      if (isRight(ok)) expect(ok.right).toBe(42)
      if (isLeft(fail_)) expect(fail_.left).toContain('abc')
    })
  })

  describe('inmutabilidad', () => {
    it('Left es inmutable (readonly)', () => {
      const e = left('error')
      expect(() => {
        // @ts-expect-error — intento de mutación
        e._tag = 'Right'
      }).toThrow()
    })

    it('Right es inmutable (readonly)', () => {
      const e = right(42)
      expect(() => {
        // @ts-expect-error — intento de mutación
        e._tag = 'Left'
      }).toThrow()
    })
  })
})
