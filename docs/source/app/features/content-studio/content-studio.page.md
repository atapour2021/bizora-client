# ContentStudioPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/content-studio/content-studio.page.ts`](../../../../../src/app/features/content-studio/content-studio.page.ts) (365 lines)

## Purpose

Route `/content-studio`. Left panel: mode toggle (text/image/video/text_image, default text_image), searchable product select, selected product card, topic, description, campaign goal (default "افزایش فروش"), platform select (اینستاگرام default, وب‌سایت, تلگرام, لینکدین, پیامک), generate button. Right panel: preview for generated text/image/video/storyboard with edit/copy/download/apply-image actions. Bottom: generation history with delete.

## Notes

- On init: `GET /content-studio/history`; auto-selects the first product and always calls `GET /products/:id` (fallback to store on error); fills topic/description if empty.
- Generate calls `POST /content-studio/generate-bundle {mode, productId, topic, description, campaignGoal, platform}` (no `tone` sent; backend defaults it).
- "ذخیره" after editing text only updates the local signal and does not call `PATCH /content-studio/:id`.
- Apply image calls `data.updateProduct(id, {imageUrl})` (`PATCH /products/:id`). Delete calls `DELETE /content-studio/:id`.
- Images/videos returned in the bundle are not stored in the database; generated images can be applied to the product or downloaded.

## Structure

**Interface `GeneratedContentItem`**

| Field | Type | Optional |
|---|---|---|
| `id` | `string` | no |
| `type` | `string` | no |
| `title` | `string` | no |
| `body` | `string` | no |
| `hashtags` | `string` | no |
| `cta` | `string` | no |

**Interface `BundleResponse`**

| Field | Type | Optional |
|---|---|---|
| `record` | `GeneratedContentItem` | yes |
| `imageUrl` | `string` | yes |
| `videoUrl` | `string` | yes |
| `videoStoryboard` | `string` | yes |

**Type `ContentMode`**: `type ContentMode = 'text' \| 'image' \| 'video' \| 'text_image';`

## Class `ContentStudioPage`

Source line 37 in `src/app/features/content-studio/content-studio.page.ts` (365 lines in file).

**Decorators**: 

**Inheritance**: `implements OnInit`

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-content-studio-page` |
| standalone | `true` |
| imports | `[ FormsModule, MatButtonModule, MatButtonToggleModule, MatIconModule, MatFormFieldModule, MatInputModule, MatProgressBarModule, MatSelectModule, ActionSpinnerComponent, PageHeaderComponent, TomanPipe, ]` |
| template | inline (160 lines) |

- **UI tags used**: `mat-button-toggle-group`, `mat-button-toggle`, `mat-form-field`, `mat-label`, `mat-select`, `mat-option`, `mat-icon`, `mat-progress-bar`
- **Control flow syntax**: `@if`, `@for`
- **Event bindings**: `(change)="mode.set($event.value)"`, `(click)="$event.stopPropagation()"`, `(keydown)="$event.stopPropagation()"`, `(click)="generate()"`, `(click)="toggleEdit()"`, `(click)="copy(c.body)"`, `(click)="downloadText(c)"`, `(click)="applyAsProductImage()"`, `(click)="deleteHistory(item.id)"`

**Injected dependencies** (via `inject()`):

- `snackBar: inject(MatSnackBar)`
- `http: inject(HttpClient)`
- `data: inject(BizoraDataService)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `snackBar` | `` |  | `inject(MatSnackBar)` |
| `http` | `` |  | `inject(HttpClient)` |
| `data` | `` |  | `inject(BizoraDataService)` |
| `mode` | `` |  | `signal<ContentMode>('text_image')` |
| `productSearch` | `` |  | `signal('')` |
| `selectedProductId` | `` |  | `signal('')` |
| `selectedProduct` | `` |  | `signal<Product \| null>(null)` |
| `topic` | `` |  | `signal('')` |
| `description` | `` |  | `signal('')` |
| `campaignGoal` | `` |  | `signal('افزایش فروش')` |
| `platform` | `` |  | `signal('اینستاگرام')` |
| `loading` | `` |  | `signal(false)` |
| `isEditing` | `` |  | `signal(false)` |
| `editedBody` | `` |  | `signal('')` |
| `current` | `` |  | `signal<GeneratedContentItem \| null>(null)` |
| `generatedImageUrl` | `` |  | `signal<string>('')` |
| `generatedVideoUrl` | `` |  | `signal<string>('')` |
| `videoStoryboard` | `` |  | `signal<string>('')` |
| `history` | `` |  | `signal<GeneratedContentItem[]>([])` |
| `filteredProducts` | `` |  | `computed(() => { const q = this.productSearch().trim().toLowerCase(); return this.data.products().filter( (p) => !q \|\| p.name.toLowerCase().includes(q) \|\| p.sku.toLowerCase().includes(q) ); })` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `ngOnInit` | `(): void` | no | public |  | 267 |
| `onProductSelect` | `(productId: string): void` | no | public |  | 275 |
| `generate` | `(): void` | no | public |  | 290 |
| `toggleEdit` | `(): void` | no | public |  | 317 |
| `applyAsProductImage` | `(): void` | no | public |  | 329 |
| `downloadText` | `(c: GeneratedContentItem): void` | no | public |  | 339 |
| `deleteHistory` | `(id: string): void` | no | public |  | 350 |
| `onImgError` | `(event: Event): void` | no | public |  | 356 |
| `copy` | `(text: string): void` | no | public |  | 360 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
