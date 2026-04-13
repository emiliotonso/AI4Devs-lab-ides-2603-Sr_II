export type Either<L, R> = Left<L> | Right<R>

export interface Left<L> {
  readonly _tag: 'Left'
  readonly left: L
}

export interface Right<R> {
  readonly _tag: 'Right'
  readonly right: R
}

export const left = <L>(value: L): Left<L> =>
  Object.freeze({ _tag: 'Left' as const, left: value })

export const right = <R>(value: R): Right<R> =>
  Object.freeze({ _tag: 'Right' as const, right: value })

export const isLeft = <L, R>(e: Either<L, R>): e is Left<L> => e._tag === 'Left'

export const isRight = <L, R>(e: Either<L, R>): e is Right<R> => e._tag === 'Right'
