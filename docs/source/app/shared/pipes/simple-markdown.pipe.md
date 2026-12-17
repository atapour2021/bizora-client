# SimpleMarkdownPipe

[Documentation index](../../../README.md)

- **Kind**: pipe
- **Source**: [`src/app/shared/pipes/simple-markdown.pipe.ts`](../../../../../src/app/shared/pipes/simple-markdown.pipe.ts) (36 lines)

## Purpose

Standalone pipe `simpleMarkdown` used for assistant replies. Escapes HTML first, then converts Markdown headings (`###`, `##`), list markers, `**bold**`, inline code, and newlines to HTML; returns `SafeHtml` via `DomSanitizer.bypassSecurityTrustHtml`.

## Notes

- Escaping occurs before conversion, so raw HTML in AI output is displayed as text. List items are converted to lines/`<br>` rather than a `<ul>` wrapper (minor rendering limitation).
- Assistant messages are the only consumer.

## Structure

## Class `SimpleMarkdownPipe`

Source line 4 in `src/app/shared/pipes/simple-markdown.pipe.ts` (36 lines in file).

**Decorators**: `@Pipe({ name: 'simpleMarkdown', standalone: true, })`

**Inheritance**: `implements PipeTransform`

**Injected dependencies** (via `inject()`):

- `sanitizer: inject(DomSanitizer)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `sanitizer` | `` |  | `inject(DomSanitizer)` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `transform` | `(value: string \| null \| undefined): SafeHtml` | no | public |  | 11 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
