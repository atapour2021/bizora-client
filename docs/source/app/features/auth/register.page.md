# RegisterPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/auth/register.page.ts`](../../../../../src/app/features/auth/register.page.ts) (127 lines)

## Purpose

Route `/register`. Reactive form with fullName, businessName (required in UI, optional in backend DTO), email (email validator), password (min 6), confirmPassword; group validator `passwordMatchValidator`. Calls `AuthService.register` then `POST /auth/register`.

## Notes

- On success refreshes data/subscription/wallet and navigates to `/dashboard`. Error snackbar says registration failed and email may be duplicated.
- New accounts receive the backend default `manager` role.

## Structure

**Exported functions**

| Function | Signature | Async |
|---|---|---|
| `passwordMatchValidator` | `(control: AbstractControl): ValidationErrors \| null` | no |

## Class `RegisterPage`

Source line 20 in `src/app/features/auth/register.page.ts` (127 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-register-page` |
| standalone | `true` |
| imports | `[ ReactiveFormsModule, RouterLink, MatButtonModule, MatFormFieldModule, MatIconModule, MatInputModule, AuthShellComponent, ]` |
| template | inline (49 lines) |

- **UI tags used**: `mat-form-field`, `mat-label`, `mat-icon`
- **Control flow syntax**: `@if`
- **Reactive form controls**: `formControlName="fullName"`, `formControlName="businessName"`, `formControlName="email"`, `formControlName="password"`, `formControlName="confirmPassword"`
- **Router links**: `routerLink="/login"`
- **Event bindings**: `(ngSubmit)="onSubmit()"`, `(click)="hidePassword.set(!hidePassword())"`

**Injected dependencies** (via `inject()`):

- `fb: inject(FormBuilder)`
- `router: inject(Router)`
- `snackBar: inject(MatSnackBar)`
- `authService: inject(AuthService)`
- `dataService: inject(BizoraDataService)`
- `subService: inject(SubscriptionService)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `fb` | `` |  | `inject(FormBuilder)` |
| `router` | `` |  | `inject(Router)` |
| `snackBar` | `` |  | `inject(MatSnackBar)` |
| `authService` | `` |  | `inject(AuthService)` |
| `dataService` | `` |  | `inject(BizoraDataService)` |
| `subService` | `` |  | `inject(SubscriptionService)` |
| `hidePassword` | `` |  | `signal(true)` |
| `form` | `` |  | `this.fb.nonNullable.group( { fullName: ['', Validators.required], businessName: ['', Validators.required], email: ['', [Validators.required, Validators.email]], password: ['', [Validators.required, Validators.minLength(6)]], confirmPassword: ['', Validators.required], }, { validators: passwordMatchValidator } )` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `onSubmit` | `(): void` | no | public |  | 110 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
