import { Either, left, right } from '@modules/shared/domain/either'

export class CandidateId {
  private constructor(private readonly _value: number) {}

  static of(n: number): Either<string, CandidateId> {
    if (!Number.isInteger(n) || n <= 0) {
      return left('CandidateId debe ser un entero positivo')
    }
    return right(new CandidateId(n))
  }

  get value(): number {
    return this._value
  }
}
