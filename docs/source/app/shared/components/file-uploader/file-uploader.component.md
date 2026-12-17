# FileUploaderComponent

[Documentation index](../../../../README.md)

- **Kind**: component
- **Source**: [`src/app/shared/components/file-uploader/file-uploader.component.ts`](../../../../../../src/app/shared/components/file-uploader/file-uploader.component.ts) (188 lines)

## Purpose

Image uploader with drag/drop and file picker, preview, remove/edit actions. Validates `image/*` type and a 5 MB limit client-side, uploads `FormData` field `file` to `POST /uploads/image`, and emits the returned URL through `valueChange`. Inputs: `label`, `accept`, `value`.

## Notes

- Server allows only PNG/JPEG/WEBP/GIF, so files like SVG pass the client check and fail on the server with 400.
- Success/failure snackbars are shown by the component; errors also trigger the global interceptor snackbar.
- Used in `ProductFormPage`.

## Structure

## Class `FileUploaderComponent`

Source line 9 in `src/app/shared/components/file-uploader/file-uploader.component.ts` (188 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-file-uploader` |
| standalone | `true` |
| imports | `[MatButtonModule, MatIconModule, MatProgressSpinnerModule]` |
| template | inline (47 lines) |

- **UI tags used**: `mat-spinner`, `mat-icon`
- **Control flow syntax**: `@if`
- **Event bindings**: `(click)="openPicker()"`, `(change)="onFileSelected($event)"`, `(click)="$event.stopPropagation()"`, `(click)="clearImage()"`

**Injected dependencies** (via `inject()`):

- `http: inject(HttpClient)`
- `snackBar: inject(MatSnackBar)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `http` | `` |  | `inject(HttpClient)` |
| `snackBar` | `` |  | `inject(MatSnackBar)` |
| `fileInput` | `` |  | `viewChild.required<ElementRef<HTMLInputElement>>('fileInput')` |
| `label` | `` |  | `input<string>('آپلود تصویر محصول')` |
| `accept` | `` |  | `input<string>('image/*')` |
| `value` | `` |  | `input<string>('')` |
| `valueChange` | `` |  | `output<string>()` |
| `isDragging` | `` |  | `signal(false)` |
| `uploading` | `` |  | `signal(false)` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `openPicker` | `(): void` | no | public |  | 133 |
| `onDragOver` | `(event: DragEvent): void` | no | public |  | 137 |
| `onDrop` | `(event: DragEvent): void` | no | public |  | 142 |
| `onFileSelected` | `(event: Event): void` | no | public |  | 149 |
| `clearImage` | `(): void` | no | public |  | 156 |
| `uploadFile` | `(file: File): void` | no | private/protected |  | 160 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
