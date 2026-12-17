# LoginPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/auth/login.page.ts`](../../../../../src/app/features/auth/login.page.ts) (120 lines)

## Purpose

Route `/login`. Reactive form with `identifier` (required) and `password` (required, min length 6), password visibility toggle, "remember me" checkbox (default true), and links to forgot password and register. Calls `AuthService.login(identifier, password, rememberMe)` then `POST /auth/login`.

## Notes

- On success: refreshes data (`BizoraDataService.refreshAll`), loads subscription and wallet, shows a success snackbar, and navigates to `/dashboard`.
- On error: shows the wrong-credentials snackbar message. Submit is disabled when the form is invalid or `loadingService.isMutating()`.
- Injecting `BizoraDataService` here triggers its constructor `refreshAll()`, causing unauthenticated GETs on the login screen.

## Structure

## Class `LoginPage`

Source line 17 in `src/app/features/auth/login.page.ts` (120 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-login-page` |
| standalone | `true` |
| imports | `[ ReactiveFormsModule, RouterLink, MatButtonModule, MatCheckboxModule, MatFormFieldModule, MatIconModule, MatInputModule, ActionSpinnerComponent, AuthShellComponent, ]` |
| template | inline (47 lines) |

- **UI tags used**: `mat-form-field`, `mat-label`, `mat-icon`, `mat-checkbox`
- **Reactive form controls**: `formControlName="identifier"`, `formControlName="password"`, `formControlName="rememberMe"`
- **Router links**: `routerLink="/forgot-password"`, `routerLink="/register"`
- **Event bindings**: `(ngSubmit)="onSubmit()"`, `(click)="hidePassword.set(!hidePassword())"`

**Injected dependencies** (via `inject()`):

- `fb: inject(FormBuilder)`
- `router: inject(Router)`
- `snackBar: inject(MatSnackBar)`
- `authService: inject(AuthService)`
- `dataService: inject(BizoraDataService)`
- `subService: inject(SubscriptionService)`
- `loadingService: inject(LoadingService)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `fb` | `` |  | `inject(FormBuilder)` |
| `router` | `` |  | `inject(Router)` |
| `snackBar` | `` |  | `inject(MatSnackBar)` |
| `authService` | `` |  | `inject(AuthService)` |
| `dataService` | `` |  | `inject(BizoraDataService)` |
| `subService` | `` |  | `inject(SubscriptionService)` |
| `loadingService` | `` |  | `inject(LoadingService)` |
| `hidePassword` | `` |  | `signal(true)` |
| `form` | `` |  | `this.fb.nonNullable.group({ identifier: ['', Validators.required], password: ['', [Validators.required, Validators.minLength(6)]], rememberMe: [true], })` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `onSubmit` | `(): void` | no | public |  | 103 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
