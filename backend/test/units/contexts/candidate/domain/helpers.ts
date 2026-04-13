/**
 * Helpers para construir objetos de dominio válidos en tests.
 * Lanza si la construcción falla (no debería ocurrir con los valores por defecto).
 */
import { isRight } from '@modules/shared/domain/either'
import { FvDate } from '@modules/shared/domain/fv-date'
import { Email } from '@contexts/candidate/domain/email.value-object'
import { CandidateId } from '@contexts/candidate/domain/candidate-id.value-object'

export const mkDate = (iso: string): FvDate => {
  const r = FvDate.of(iso)
  if (!isRight(r)) throw new Error(`FvDate inválido: ${iso}`)
  return r.right
}

export const mkEmail = (raw: string): Email => {
  const r = Email.of(raw)
  if (!isRight(r)) throw new Error(`Email inválido: ${raw}`)
  return r.right
}

export const mkCandidateId = (n: number): CandidateId => {
  const r = CandidateId.of(n)
  if (!isRight(r)) throw new Error(`CandidateId inválido: ${n}`)
  return r.right
}
