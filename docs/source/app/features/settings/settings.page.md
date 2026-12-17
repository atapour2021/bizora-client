# SettingsPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/settings/settings.page.ts`](../../../../../src/app/features/settings/settings.page.ts) (157 lines)

## Purpose

Route `/settings`. Loads `GET /settings` on init; save button sends `PUT /settings` with 11 fields. Tabs: business profile, account (read-only name/email/role), general settings (tax %, discount %, invoice prefix, allow negative stock), appearance (dark mode via ThemeService), currency and calendar, and AI tone.

## Notes

- No form validation; numeric inputs are coerced with unary `+`. Email is not validated.
- `PUT /settings` is restricted to admin/manager (all self-registered users are manager); 403 is shown only by the interceptor.
- Settings load has no error branch. Fields such as `invoicePrefix`, `defaultDiscountPercent`, `currency`, `calendar`, and `aiTone` are stored but not applied elsewhere in the codebase.

## Structure

## Class `SettingsPage`

Source line 18 in `src/app/features/settings/settings.page.ts` (157 lines in file).

**Decorators**: 

**Inheritance**: `implements OnInit`

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-settings-page` |
| standalone | `true` |
| imports | `[FormsModule, MatButtonModule, MatTabsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatSlideToggleModule, ActionSpinnerComponent, PageHeaderComponent]` |
| template | inline (55 lines) |

- **UI tags used**: `mat-tab-group`, `mat-tab`, `mat-form-field`, `mat-label`, `mat-slide-toggle`, `mat-select`, `mat-option`
- **Control flow syntax**: `@if`
- **Event bindings**: `(click)="save()"`, `(change)="allowNegativeStock.set($event.checked)"`, `(change)="themeService.toggleTheme()"`

**Injected dependencies** (via `inject()`):

- `authService: inject(AuthService)`
- `themeService: inject(ThemeService)`
- `loadingService: inject(LoadingService)`
- `snackBar: inject(MatSnackBar)`
- `http: inject(HttpClient)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `authService` | `` |  | `inject(AuthService)` |
| `themeService` | `` |  | `inject(ThemeService)` |
| `loadingService` | `` |  | `inject(LoadingService)` |
| `snackBar` | `` |  | `inject(MatSnackBar)` |
| `http` | `` |  | `inject(HttpClient)` |
| `businessName` | `` |  | `signal('')` |
| `phone` | `` |  | `signal('')` |
| `email` | `` |  | `signal('')` |
| `address` | `` |  | `signal('')` |
| `defaultTaxPercent` | `` |  | `signal(10)` |
| `defaultDiscountPercent` | `` |  | `signal(0)` |
| `allowNegativeStock` | `` |  | `signal(false)` |
| `invoicePrefix` | `` |  | `signal('INV')` |
| `currency` | `` |  | `signal('toman')` |
| `calendar` | `` |  | `signal('jalali')` |
| `aiTone` | `` |  | `signal('pro')` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `ngOnInit` | `(): void` | no | public |  | 102 |
| `save` | `(): void` | no | public |  | 137 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
