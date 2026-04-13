import { CandidateId } from '@contexts/candidate/domain/candidate-id.value-object'
import { isLeft, isRight } from '@modules/shared/domain/either'

describe('CandidateId', () => {
  describe('CandidateId.of() — casos válidos', () => {
    it('acepta entero positivo 1', () => {
      expect(isRight(CandidateId.of(1))).toBe(true)
    })

    it('acepta entero positivo grande', () => {
      expect(isRight(CandidateId.of(99999))).toBe(true)
    })

    it('retorna el valor correcto', () => {
      const result = CandidateId.of(42)
      if (isRight(result)) {
        expect(result.right.value).toBe(42)
      }
    })
  })

  describe('CandidateId.of() — casos inválidos', () => {
    it('rechaza 0', () => {
      expect(isLeft(CandidateId.of(0))).toBe(true)
    })

    it('rechaza negativo', () => {
      expect(isLeft(CandidateId.of(-1))).toBe(true)
    })

    it('rechaza decimal', () => {
      expect(isLeft(CandidateId.of(1.5))).toBe(true)
    })

    it('rechaza NaN', () => {
      expect(isLeft(CandidateId.of(NaN))).toBe(true)
    })

    it('retorna Left con mensaje descriptivo', () => {
      const result = CandidateId.of(0)
      if (isLeft(result)) {
        expect(result.left).toBe('CandidateId debe ser un entero positivo')
      }
    })
  })
})
