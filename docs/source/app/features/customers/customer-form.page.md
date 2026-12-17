# CustomerFormPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/customers/customer-form.page.ts`](../../../../../src/app/features/customers/customer-form.page.ts) (106 lines)

## Purpose

Routes `/customers/new` and `/customers/:id/edit`. Reactive form: name (required), phone (required), email (required, email format), company, address, type (new/regular/vip/wholesale). Edit prefills from the store.

## Notes

- Create calls `data.addCustomer({...value, status: "active", notes: []})`; `status` and `notes` are not in `CreateCustomerDto`, so the global validation pipe returns 400 (P1-1).
- Update sends the form value to `PATCH /customers/:id` (valid DTO).
- Submission is fire-and-forget; navigation to `/customers` and a snackbar happen immediately.

## Structure

## Class `CustomerFormPage`

Source line 13 in `src/app/features/customers/customer-form.page.ts` (106 lines in file).

**Decorators**: 

**Inheritance**: `implements OnInit`

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-customer-form-page` |
| standalone | `true` |
| imports | `[ReactiveFormsModule, RouterLink, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule, PageHeaderComponent]` |
| template | inline (45 lines) |

- **UI tags used**: `mat-form-field`, `mat-label`, `mat-select`, `mat-option`
- **Reactive form controls**: `formControlName="name"`, `formControlName="phone"`, `formControlName="email"`, `formControlName="company"`, `formControlName="type"`, `formControlName="address"`
- **Router links**: `routerLink="/customers"`
- **Event bindings**: `(ngSubmit)="onSubmit()"`

**Injected dependencies** (via `inject()`):

- `data: inject(BizoraDataService)`
- `fb: inject(FormBuilder)`
- `router: inject(Router)`
- `snackBar: inject(MatSnackBar)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `data` | `` |  | `inject(BizoraDataService)` |
| `fb` | `` |  | `inject(FormBuilder)` |
| `router` | `` |  | `inject(Router)` |
| `snackBar` | `` |  | `inject(MatSnackBar)` |
| `id` | `` |  | `input<string>()` |
| `isEdit` | `` |  | `computed(() => Boolean(this.id()))` |
| `form` | `` |  | `this.fb.nonNullable.group({ name: ['', Validators.required], phone: ['', Validators.required], email: ['', [Validators.required, Validators.email]], company: [''], address: [''], type: ['new' as CustomerType, Validators.required], })` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `ngOnInit` | `(): void` | no | public |  | 86 |
| `onSubmit` | `(): void` | no | public |  | 93 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
