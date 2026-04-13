import { Email } from '@contexts/candidate/domain/email.value-object'
import { isLeft, isRight } from '@modules/shared/domain/either'

describe('Email', () => {
  describe('Email.of() — casos válidos', () => {
    it('acepta un email con formato correcto', () => {
      expect(isRight(Email.of('user@example.com'))).toBe(true)
    })

    it('acepta email con subdomain', () => {
      expect(isRight(Email.of('user@mail.example.com'))).toBe(true)
    })

    it('normaliza a lowercase', () => {
      const result = Email.of('USER@EXAMPLE.COM')
      if (isRight(result)) {
        expect(result.right.value).toBe('user@example.com')
      }
    })

    it('hace trim del input', () => {
      const result = Email.of('  user@example.com  ')
      if (isRight(result)) {
        expect(result.right.value).toBe('user@example.com')
      }
    })

    it('normaliza trim + lowercase juntos', () => {
      const result = Email.of('  JUAN@EMPRESA.ES  ')
      if (isRight(result)) {
        expect(result.right.value).toBe('juan@empresa.es')
      }
    })
  })

  describe('Email.of() — casos inválidos', () => {
    it('rechaza email sin @', () => {
      expect(isLeft(Email.of('userexample.com'))).toBe(true)
    })

    it('rechaza email sin dominio', () => {
      expect(isLeft(Email.of('user@'))).toBe(true)
    })

    it('rechaza email sin extensión de dominio', () => {
      expect(isLeft(Email.of('user@example'))).toBe(true)
    })

    it('rechaza string vacío', () => {
      expect(isLeft(Email.of(''))).toBe(true)
    })

    it('rechaza solo espacios', () => {
      expect(isLeft(Email.of('   '))).toBe(true)
    })

    it('retorna Left con mensaje descriptivo', () => {
      const result = Email.of('no-es-email')
      if (isLeft(result)) {
        expect(result.left).toBe('Formato de email inválido')
      }
    })
  })

  describe('value getter', () => {
    it('retorna el valor normalizado', () => {
      const result = Email.of('Test@Domain.COM')
      if (isRight(result)) {
        expect(result.right.value).toBe('test@domain.com')
      }
    })
  })
})
