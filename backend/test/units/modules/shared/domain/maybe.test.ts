import { Maybe, just, nothing, isJust, isNothing, fromNullable } from '@modules/shared/domain/maybe'

describe('Maybe', () => {
  describe('just()', () => {
    it('crea un Just con el valor dado', () => {
      const result = just(42)
      expect(result._tag).toBe('Just')
      expect(result.value).toBe(42)
    })

    it('isJust retorna true para Just', () => {
      expect(isJust(just(42))).toBe(true)
    })

    it('isNothing retorna false para Just', () => {
      expect(isNothing(just(42))).toBe(false)
    })

    it('just(0) — valor falsy no es Nothing', () => {
      expect(isJust(just(0))).toBe(true)
    })

    it('just("") — string vacío no es Nothing', () => {
      expect(isJust(just(''))).toBe(true)
    })

    it('just(false) — boolean false no es Nothing', () => {
      expect(isJust(just(false))).toBe(true)
    })
  })

  describe('nothing()', () => {
    it('crea un Nothing', () => {
      const result = nothing()
      expect(result._tag).toBe('Nothing')
    })

    it('isNothing retorna true para Nothing', () => {
      expect(isNothing(nothing())).toBe(true)
    })

    it('isJust retorna false para Nothing', () => {
      expect(isJust(nothing())).toBe(false)
    })
  })

  describe('fromNullable()', () => {
    it('retorna Just para un valor no-nulo', () => {
      const result = fromNullable('valor')
      expect(isJust(result)).toBe(true)
      if (isJust(result)) expect(result.value).toBe('valor')
    })

    it('retorna Nothing para null', () => {
      expect(isNothing(fromNullable(null))).toBe(true)
    })

    it('retorna Nothing para undefined', () => {
      expect(isNothing(fromNullable(undefined))).toBe(true)
    })

    it('retorna Just para 0 (falsy pero no nulo)', () => {
      const result = fromNullable(0)
      expect(isJust(result)).toBe(true)
    })

    it('retorna Just para string vacío (falsy pero no nulo)', () => {
      const result = fromNullable('')
      expect(isJust(result)).toBe(true)
    })

    it('retorna Just para false (falsy pero no nulo)', () => {
      const result = fromNullable(false)
      expect(isJust(result)).toBe(true)
    })
  })

  describe('narrowing de tipos', () => {
    it('narrows correctamente a Just', () => {
      const m: Maybe<string> = just('hola')
      if (isJust(m)) {
        expect(m.value).toBe('hola')
      } else {
        fail('Debería ser Just')
      }
    })

    it('permite usar Maybe en un flujo discriminado', () => {
      const findUser = (id: number): Maybe<string> =>
        id === 1 ? just('Juan') : nothing()

      const found = findUser(1)
      const notFound = findUser(99)

      expect(isJust(found)).toBe(true)
      expect(isNothing(notFound)).toBe(true)
      if (isJust(found)) expect(found.value).toBe('Juan')
    })
  })
})
