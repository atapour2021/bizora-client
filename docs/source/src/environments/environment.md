# Environments

[Documentation index](../../README.md)

- **Kind**: config
- **Source**: [`src/environments/environment.ts`](../../../../src/environments/environment.ts) (18 lines)
- **Source**: [`src/environments/environment.prod.ts`](../../../../src/environments/environment.prod.ts) (5 lines)

## Purpose

Angular environment files. Both define `apiUrl: "/api/v1"`. The production build swaps `environment.ts` for `environment.prod.ts` via `fileReplacements` in `angular.json`.

## Notes

- Requests go to the same origin under `/api/v1`; dev relies on `proxy.conf.json`.

## Structure

**Exported values**

- `environment = { production: false, apiUrl: '/api/v1', }`

**Exported values**

- `environment = { production: true, apiUrl: '/api/v1', }`

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
