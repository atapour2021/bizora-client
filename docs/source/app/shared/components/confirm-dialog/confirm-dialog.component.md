# ConfirmDialogComponent

[Documentation index](../../../../README.md)

- **Kind**: component
- **Source**: [`src/app/shared/components/confirm-dialog/confirm-dialog.component.ts`](../../../../../../src/app/shared/components/confirm-dialog/confirm-dialog.component.ts) (35 lines)

## Purpose

Material confirmation dialog opened with data `{title, message, confirmLabel?, cancelLabel?}`; closes with a boolean result. Used by orders list and customer/product delete actions.

## Notes

- Quotations list does not use it (native `window.confirm` on desktop, no confirmation on mobile).

## Structure

**Interface `ConfirmDialogData`**

| Field | Type | Optional |
|---|---|---|
| `title` | `string` | no |
| `message` | `string` | no |
| `confirmLabel` | `string` | yes |
| `cancelLabel` | `string` | yes |

## Class `ConfirmDialogComponent`

Source line 12 in `src/app/shared/components/confirm-dialog/confirm-dialog.component.ts` (35 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-confirm-dialog` |
| standalone | `true` |
| imports | `[MatDialogModule, MatButtonModule]` |
| template | inline (14 lines) |

- **UI tags used**: `mat-dialog-content`, `mat-dialog-actions`
- **Event bindings**: `(click)="dialogRef.close(false)"`, `(click)="dialogRef.close(true)"`

**Injected dependencies** (via `inject()`):

- `dialogRef: inject(MatDialogRef<ConfirmDialogComponent>)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `dialogRef` | `` |  | `inject(MatDialogRef<ConfirmDialogComponent>)` |
| `data` | `` |  | `inject<ConfirmDialogData>(MAT_DIALOG_DATA)` |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
