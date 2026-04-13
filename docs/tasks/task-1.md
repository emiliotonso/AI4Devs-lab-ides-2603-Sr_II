# task-1: Shared Domain Wrappers — Either, Maybe, FvDate

**Área:** Backend — Shared Infrastructure  
**Puntos:** 5  
**Prioridad:** 1 — Son los tipos fundamentales del dominio. Ninguna capa de domain ni application puede implementarse sin ellos.  
**Estado:** ✅ Completada

---

## Problemas encontrados y soluciones

### P1: `readonly` no lanza en runtime — requiere `Object.freeze()`
**Contexto:** Los tests de inmutabilidad de `Either` esperaban que asignar a una propiedad `readonly` lanzara un error en runtime.  
**Causa:** `readonly` en TypeScript es solo un chequeo en tiempo de compilación. En JavaScript puro, el objeto `{ _tag: 'Left', left: value }` es mutable en runtime.  
**Solución:** Usar `Object.freeze()` en los constructores `left()` y `right()` para garantizar inmutabilidad real en runtime (funciona en strict mode, que TypeScript emite por defecto en CommonJS).

### P2: `app.listen()` al importar `index.ts` en tests — `EADDRINUSE`
**Contexto:** Al importar `src/index.ts` en `app.test.ts`, el servidor intentaba escuchar en el puerto 3010 y fallaba con `EADDRINUSE`.  
**Causa:** `app.listen()` estaba en el scope raíz del módulo, ejecutándose siempre al importar.  
**Solución:** Guardar la llamada con `if (require.main === module)` para que solo arranque el servidor cuando el archivo se ejecuta directamente.

---

## Descripción

Crear los tres wrappers de tipos funcionales que reemplazan patrones inseguros (`null`, `undefined`, `try/catch`, `Date` nativo) en todas las capas domain y application del proyecto.

## Dependencias

### Debe finalizar antes de comenzar esta tarea
_Ninguna. Es el punto de partida absoluto._

### Tareas que deben comenzarse al finalizar esta
- **task-2** — El dominio usa Either, Maybe y FvDate en entidades y value objects.

---

## Estructura de archivos a crear

```
backend/src/modules/shared/domain/either.ts
backend/src/modules/shared/domain/maybe.ts
backend/src/modules/shared/domain/fv-date.ts
backend/test/units/modules/shared/domain/either.test.ts
backend/test/units/modules/shared/domain/maybe.test.ts
backend/test/units/modules/shared/domain/fv-date.test.ts
```

---

## Especificación: `either.ts`

```typescript
export type Either<L, R> = Left<L> | Right<R>

interface Left<L>  { readonly _tag: 'Left';  readonly left: L  }
interface Right<R> { readonly _tag: 'Right'; readonly right: R }

export const left  = <L>(value: L): Left<L>   => ({ _tag: 'Left',  left:  value })
export const right = <R>(value: R): Right<R>  => ({ _tag: 'Right', right: value })
export const isLeft  = <L, R>(e: Either<L, R>): e is Left<L>  => e._tag === 'Left'
export const isRight = <L, R>(e: Either<L, R>): e is Right<R> => e._tag === 'Right'
```

## Especificación: `maybe.ts`

```typescript
export type Maybe<T> = Just<T> | Nothing

interface Just<T>  { readonly _tag: 'Just';    readonly value: T }
interface Nothing  { readonly _tag: 'Nothing' }

export const just    = <T>(value: T): Just<T> => ({ _tag: 'Just', value })
export const nothing = (): Nothing             => ({ _tag: 'Nothing' })
export const isJust    = <T>(m: Maybe<T>): m is Just<T>  => m._tag === 'Just'
export const isNothing = <T>(m: Maybe<T>): m is Nothing  => m._tag === 'Nothing'
export const fromNullable = <T>(value: T | null | undefined): Maybe<T> =>
  value == null ? nothing() : just(value)
```

## Especificación: `fv-date.ts`

```typescript
// Wrapper inmutable sobre Date que elimina el uso de Date nativo en domain/application.
// Depende de Either para construcción segura.
export class FvDate {
  private constructor(private readonly _value: Date) {}

  static of(raw: string | Date): Either<string, FvDate>  // retorna Left si fecha inválida
  toISOString(): string
  toDate(): Date                                          // solo para uso en infrastructure/
  isBefore(other: FvDate): boolean
  isAfter(other: FvDate): boolean
  equals(other: FvDate): boolean
}
```

---

## Criterios de aceptación

### Either
- [ ] `left(value)` crea un Left; `isLeft` lo detecta
- [ ] `right(value)` crea un Right; `isRight` lo detecta
- [ ] TypeScript infiere el tipo correcto en narrowing (`if (isLeft(e)) { e.left ... }`)
- [ ] No hay dependencias externas

### Maybe
- [ ] `just(value)` crea Just; `nothing()` crea Nothing
- [ ] `isJust` / `isNothing` hacen narrowing correcto
- [ ] `fromNullable(null)` → Nothing; `fromNullable("x")` → Just("x")

### FvDate
- [ ] `FvDate.of("2024-01-15")` → Right<FvDate>
- [ ] `FvDate.of("no-es-fecha")` → Left<string> con mensaje de error
- [ ] `FvDate.of(new Date())` → Right<FvDate>
- [ ] `isBefore` y `isAfter` comparan correctamente
- [ ] `equals` retorna true para misma fecha
- [ ] `toDate()` retorna una copia (inmutabilidad)
- [ ] No expone el `Date` interno excepto por `toDate()`

---

## Convenciones aplicadas

- Archivos: `kebab-case.ts` bajo `modules/shared/domain/`
- No `class` para Either/Maybe — son uniones discriminadas
- No `null` ni `undefined` en las implementaciones
- No `any` — usar `unknown` con narrowing explícito si necesario
