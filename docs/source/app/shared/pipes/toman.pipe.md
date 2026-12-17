# TomanPipe

[Documentation index](../../../README.md)

- **Kind**: pipe
- **Source**: [`src/app/shared/pipes/toman.pipe.ts`](../../../../../src/app/shared/pipes/toman.pipe.ts) (16 lines)

## Purpose

Standalone pipe `toman` that formats a number with `Intl.NumberFormat("fa-IR")` and appends "تومان" unless `showUnit` is false. Null/undefined values render as a dash or zero per source.

## Structure

## Class `TomanPipe`

Source line 3 in `src/app/shared/pipes/toman.pipe.ts` (16 lines in file).

**Decorators**: `@Pipe({ name: 'toman', standalone: true, })`

**Inheritance**: `implements PipeTransform`

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `transform` | `(value: number \| null \| undefined, showUnit): string` | no | public |  | 8 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
