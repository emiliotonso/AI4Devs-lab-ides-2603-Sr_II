import { Either, left, right } from './either'

export class FvDate {
  private constructor(private readonly _value: Date) {}

  static of(raw: string | Date): Either<string, FvDate> {
    const date = raw instanceof Date ? new Date(raw.getTime()) : new Date(raw)
    if (isNaN(date.getTime())) {
      return left('Fecha inválida')
    }
    return right(new FvDate(date))
  }

  toISOString(): string {
    return this._value.toISOString()
  }

  toDate(): Date {
    return new Date(this._value.getTime())
  }

  isBefore(other: FvDate): boolean {
    return this._value.getTime() < other._value.getTime()
  }

  isAfter(other: FvDate): boolean {
    return this._value.getTime() > other._value.getTime()
  }

  equals(other: FvDate): boolean {
    return this._value.getTime() === other._value.getTime()
  }
}
