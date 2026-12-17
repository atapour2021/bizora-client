# LoadingService

[Documentation index](../../../README.md)

- **Kind**: service
- **Source**: [`src/app/core/services/loading.service.ts`](../../../../../src/app/core/services/loading.service.ts) (27 lines)

## Purpose

Loading counters for HTTP activity: fetch counter for GET requests and mutation counter for other methods, with `start(method)`, `stop(method)`, and computed `isFetching` / `isMutating` signals used by skeletons and spinners.

## Structure

## Class `LoadingService`

Source line 3 in `src/app/core/services/loading.service.ts` (27 lines in file).

**Decorators**: `@Injectable({ providedIn: 'root' })`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `getCount` | `` |  | `signal(0)` |
| `mutationCount` | `` |  | `signal(0)` |
| `isFetching` | `` |  | `computed(() => this.getCount() > 0)` |
| `isMutating` | `` |  | `computed(() => this.mutationCount() > 0)` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `start` | `(method: string): void` | no | public |  | 11 |
| `stop` | `(method: string): void` | no | public |  | 19 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
