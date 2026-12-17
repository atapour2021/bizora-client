# ForgotPasswordPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/auth/forgot-password.page.ts`](../../../../../src/app/features/auth/forgot-password.page.ts) (112 lines)

## Purpose

Route `/forgot-password`. Single required `identifier` field. Sends `POST /auth/forgot-password` directly with HttpClient; the backend always returns 501 NotImplemented. Displays the server message in an info box ("اطلاعیه سیستم") with a link back to login, plus a snackbar.

## Notes

- There is no password reset flow in the backend or frontend.
- The auth interceptor skips snackbar errors for `/auth/` URLs, so the page handles the error itself.

## Structure

## Class `ForgotPasswordPage`

Source line 13 in `src/app/features/auth/forgot-password.page.ts` (112 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-forgot-password-page` |
| standalone | `true` |
| imports | `[ ReactiveFormsModule, RouterLink, MatButtonModule, MatFormFieldModule, MatIconModule, MatInputModule, AuthShellComponent, ]` |
| template | inline (37 lines) |

- **UI tags used**: `mat-icon`, `mat-form-field`, `mat-label`
- **Control flow syntax**: `@if`
- **Reactive form controls**: `formControlName="identifier"`
- **Router links**: `routerLink="/login"`
- **Event bindings**: `(ngSubmit)="onSubmit()"`

**Injected dependencies** (via `inject()`):

- `fb: inject(FormBuilder)`
- `http: inject(HttpClient)`
- `snackBar: inject(MatSnackBar)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `fb` | `` |  | `inject(FormBuilder)` |
| `http` | `` |  | `inject(HttpClient)` |
| `snackBar` | `` |  | `inject(MatSnackBar)` |
| `submitting` | `` |  | `signal(false)` |
| `isError` | `` |  | `signal(false)` |
| `serverMessage` | `` |  | `signal('')` |
| `form` | `` |  | `this.fb.nonNullable.group({ identifier: ['', Validators.required], })` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `onSubmit` | `(): void` | no | public |  | 87 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
