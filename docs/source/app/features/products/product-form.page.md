# ProductFormPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/products/product-form.page.ts`](../../../../../src/app/features/products/product-form.page.ts) (132 lines)

## Purpose

Routes `/products/new` and `/products/:id/edit`. Reactive form: name, sku, category (default "عمومی"), description, purchasePrice, sellingPrice, minStock (default 5), stockCentral (default 10), active (default true), and imageUrl via `FileUploaderComponent` (`POST /uploads/image`). Shows live margin percent.

## Notes

- Create sends `{...value, stockStore: 0, stockOther: 0}` (valid `CreateProductDto`); edit sends the form value (valid `UpdateProductDto`).
- Submission is fire-and-forget with immediate navigation and snackbar.
- Duplicate SKU (409) and plan product limit (403) are shown only by the global interceptor snackbar.

## Structure

## Class `ProductFormPage`

Source line 13 in `src/app/features/products/product-form.page.ts` (132 lines in file).

**Decorators**: 

**Inheritance**: `implements OnInit`

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-product-form-page` |
| standalone | `true` |
| imports | `[ReactiveFormsModule, RouterLink, MatButtonModule, MatFormFieldModule, MatInputModule, MatSlideToggleModule, FileUploaderComponent, PageHeaderComponent]` |
| template | inline (55 lines) |

- **UI tags used**: `mat-form-field`, `mat-label`, `mat-slide-toggle`
- **Reactive form controls**: `formControlName="name"`, `formControlName="sku"`, `formControlName="category"`, `formControlName="purchasePrice"`, `formControlName="sellingPrice"`, `formControlName="minStock"`, `formControlName="stockCentral"`, `formControlName="active"`
- **Router links**: `routerLink="/products"`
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
| `form` | `` |  | `this.fb.nonNullable.group({ name: ['', Validators.required], sku: ['', Validators.required], category: ['عمومی', Validators.required], description: [''], purchasePrice: [0, [Validators.required, Validators.min(0)]], sellingPrice: [0, [Validators.required, Validators.min(0)]], minStock: [5, [Validators.required, Validators.min(0)]], stockCentral: [10, [Validators.required, Validators.min(0)]], active: [true], imageUrl: ['assets/icon/favicon.png'], })` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `ngOnInit` | `(): void` | no | public |  | 101 |
| `marginPercent` | `(): number` | no | public |  | 108 |
| `onSubmit` | `(): void` | no | public |  | 114 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
