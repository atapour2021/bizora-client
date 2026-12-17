# Frontend configuration files

[Documentation index](../README.md)

- **Kind**: config
- **Source**: [`angular.json`](../../../angular.json) (146 lines)
- **Source**: [`package.json`](../../../package.json) (58 lines)
- **Source**: [`tsconfig.json`](../../../tsconfig.json) (31 lines)
- **Source**: [`proxy.conf.json`](../../../proxy.conf.json) (14 lines)
- **Source**: [`playwright.config.ts`](../../../playwright.config.ts) (28 lines)
- **Source**: [`e2e/app.spec.ts`](../../../e2e/app.spec.ts) (7 lines)
- **Source**: [`ionic.config.json`](../../../ionic.config.json) (6 lines)

## Purpose

Angular workspace, scripts, TypeScript strictness, dev proxy, Ionic project config, and Playwright e2e configuration.

## Notes

- Angular 22 with `@angular/build:application` builder, output `www/`, entry `src/main.ts`, styles `["src/global.scss","src/theme/variables.scss"]`, `inlineStyleLanguage: "scss"`.
- Dev server: host `0.0.0.0`, port `4200`, proxy config file. `proxy.conf.json` forwards `/api` and `/uploads` to `http://127.0.0.1:3001` (backend code default is 3000).
- Scripts include `start` (`ng serve`), `build` (`ng build`), `watch`, `test:unit` (`ng test --no-watch`), `test:e2e` (Playwright), and `lint`.
- Production budgets: initial 2 MB warning / 5 MB error; component styles 2 KB warning / 4 KB error.
- Unit-test builder is `@angular/build:unit-test` with Vitest runner; its config file `vitest.config.mts` is absent. Playwright spec `e2e/app.spec.ts` is a stale Ionic starter test checking "Ready to create an app?" and `#container`.

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
