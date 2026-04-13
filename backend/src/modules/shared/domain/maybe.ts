export type Maybe<T> = Just<T> | Nothing

export interface Just<T> {
  readonly _tag: 'Just'
  readonly value: T
}

export interface Nothing {
  readonly _tag: 'Nothing'
}

export const just = <T>(value: T): Just<T> => ({ _tag: 'Just', value })

export const nothing = (): Nothing => ({ _tag: 'Nothing' })

export const isJust = <T>(m: Maybe<T>): m is Just<T> => m._tag === 'Just'

export const isNothing = <T>(m: Maybe<T>): m is Nothing => m._tag === 'Nothing'

export const fromNullable = <T>(value: T | null | undefined): Maybe<T> =>
  value == null ? nothing() : just(value)
