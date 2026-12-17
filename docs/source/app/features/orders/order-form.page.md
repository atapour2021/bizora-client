# OrderFormPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/orders/order-form.page.ts`](../../../../../src/app/features/orders/order-form.page.ts) (177 lines)

## Purpose

Routes `/orders/new` and `/orders/:id/edit`. Reactive single-item order form: customerId, productId, quantity (min 1), channel, discount, shipping. Live total preview = price × quantity − discount + shipping (no tax). Edit prefills from the order in the signal store.

## Notes

- Create call `data.addOrder({customerId, customerName, date, channel, orderStatus, paymentStatus, items, discount, tax: 0, shipping, totalAmount})` includes fields not in `CreateOrderDto` (`orderStatus`, `paymentStatus`, `tax`, `totalAmount`), so the backend rejects it with 400 (P1-1).
- Edit call sends `{customerId, customerName, channel, items:[one item], discount, shipping}` which matches `UpdateOrderDto`; the server replaces all items with this single item and recomputes tax/prices.
- Submission is fire-and-forget; the page navigates to `/orders` and shows a snackbar immediately.
- No date, tax, or notes inputs; only one item can be edited (P1-7).

## Structure

## Class `OrderFormPage`

Source line 14 in `src/app/features/orders/order-form.page.ts` (177 lines in file).

**Decorators**: 

**Inheritance**: `implements OnInit`

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-order-form-page` |
| standalone | `true` |
| imports | `[ReactiveFormsModule, RouterLink, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule, PageHeaderComponent, TomanPipe]` |
| template | inline (67 lines) |

- **UI tags used**: `mat-form-field`, `mat-label`, `mat-select`, `mat-option`
- **Control flow syntax**: `@for`
- **Reactive form controls**: `formControlName="customerId"`, `formControlName="productId"`, `formControlName="quantity"`, `formControlName="channel"`, `formControlName="discount"`, `formControlName="shipping"`
- **Router links**: `routerLink="/orders"`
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
| `form` | `` |  | `this.fb.nonNullable.group({ customerId: ['', Validators.required], productId: ['', Validators.required], quantity: [1, [Validators.required, Validators.min(1)]], channel: ['website' as SalesChannel, Validators.required], discount: [0, Validators.min(0)], shipping: [0, Validators.min(0)], })` |
| `tick` | `` |  | `signal(0)` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `ngOnInit` | `(): void` | no | public |  | 112 |
| `calculatedTotal` | `(): number` | no | public |  | 127 |
| `onSubmit` | `(): void` | no | public |  | 135 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
