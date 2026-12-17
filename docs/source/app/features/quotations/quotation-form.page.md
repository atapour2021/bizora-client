# QuotationFormPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/quotations/quotation-form.page.ts`](../../../../../src/app/features/quotations/quotation-form.page.ts) (187 lines)

## Purpose

Route `/quotations/new`. Contains an AI draft builder (prompt input calls `POST /quotations/ai-draft` and patches the form) and a reactive single-item form: customerId, productId, quantity (min 1), discountPercent (0–100), taxPercent (default 10, min 0), shippingCost (min 0). Shows a live total preview including discount, tax, and shipping.

## Notes

- Create builds a payload with `issueDate`/`expiryDate` (today and +10 days Jalali), `items`, `taxPercent`, `shippingCost`, and also `status: "pending"` and `totalAmount`, which are not in `CreateQuotationDto`; the backend rejects the request with 400 (P1-1).
- The AI draft result patch fills customerId, productId, quantity, discountPercent, taxPercent and shows default-choice notes in a snackbar.
- No edit mode; submission is fire-and-forget with immediate navigation to `/quotations`.

## Structure

## Class `QuotationFormPage`

Source line 16 in `src/app/features/quotations/quotation-form.page.ts` (187 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-quotation-form-page` |
| standalone | `true` |
| imports | `[FormsModule, ReactiveFormsModule, RouterLink, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, MatSelectModule, PageHeaderComponent, TomanPipe]` |
| template | inline (64 lines) |

- **UI tags used**: `mat-icon`, `mat-form-field`, `mat-label`, `mat-select`, `mat-option`
- **Control flow syntax**: `@for`
- **Reactive form controls**: `formControlName="customerId"`, `formControlName="productId"`, `formControlName="quantity"`, `formControlName="discountPercent"`, `formControlName="taxPercent"`, `formControlName="shippingCost"`
- **Router links**: `routerLink="/quotations"`
- **Event bindings**: `(click)="generateWithAi()"`, `(ngSubmit)="onSubmit()"`

**Injected dependencies** (via `inject()`):

- `data: inject(BizoraDataService)`
- `http: inject(HttpClient)`
- `fb: inject(FormBuilder)`
- `router: inject(Router)`
- `snackBar: inject(MatSnackBar)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `data` | `` |  | `inject(BizoraDataService)` |
| `http` | `` |  | `inject(HttpClient)` |
| `fb` | `` |  | `inject(FormBuilder)` |
| `router` | `` |  | `inject(Router)` |
| `snackBar` | `` |  | `inject(MatSnackBar)` |
| `aiPrompt` | `` |  | `signal('')` |
| `aiLoading` | `` |  | `signal(false)` |
| `form` | `` |  | `this.fb.nonNullable.group({ customerId: ['', Validators.required], productId: ['', Validators.required], quantity: [1, [Validators.required, Validators.min(1)]], discountPercent: [0, [Validators.min(0), Validators.max(100)]], taxPercent: [10, Validators.min(0)], shippingCost: [0, Validators.min(0)], })` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `generateWithAi` | `(): void` | no | public |  | 112 |
| `finalTotal` | `(): number` | no | public |  | 148 |
| `onSubmit` | `(): void` | no | public |  | 157 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
