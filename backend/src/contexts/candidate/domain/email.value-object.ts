import { Either, left, right } from '@modules/shared/domain/either'

export class Email {
  private constructor(private readonly _value: string) {}

  static of(raw: string): Either<string, Email> {
    const trimmed = raw.trim().toLowerCase()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(trimmed)) {
      return left('Formato de email inválido')
    }
    return right(new Email(trimmed))
  }

  get value(): string {
    return this._value
  }
}
