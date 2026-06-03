# Contract: Typing Engine (`frontend/src/lib/typingEngine.js`)

Pure, framework-free module that converts input text into an ordered sequence of key-press
events against a keyboard layout. This is the core, fully unit-tested (100%) contract for the
feature.

## `buildKeyPressSequence(text, layout) → KeyPressEvent[]`

**Inputs**

- `text: string` — the user-supplied input (may be empty).
- `layout: KeyboardLayout` — data-driven layout (see `keyboard-layout.schema.md`).

**Output**

- `KeyPressEvent[]` — one event per character in `text`, in order. Each event:
  - `{ index, char, type: "press", keyId }` when the character maps to a key.
  - `{ index, char, type: "skip", keyId: null }` when no key maps the character.

**Behavioral contract**

| ID | Given | Then |
|----|-------|------|
| TE-1 | `text = ""` | returns `[]` (FR-010). |
| TE-2 | `text = "hi"`, both mapped | `[press h, press i]` in order (FR-003). |
| TE-3 | `text = "ll"` | two `press` events with the same `keyId` (FR-005). |
| TE-4 | `text = "a b"` (space mapped) | space yields a `press` to the space key (Edge Case). |
| TE-5 | `text = "a€"`, `€` unmapped | `[press a, skip €]`; sequence not interrupted (FR-006, SC-005). |
| TE-6 | `text = "Hi"` (uppercase) | `H` maps to the lowercase `h` key; `char` preserved as `"H"` (Edge Case). |

**Invariants**: output length equals `text.length`; `index` values are `0..n-1` ascending and
contiguous; `keyId` is non-null iff `type === "press"`.

## `accumulateOutput(events) → { output: string, skipped: string[] }`

Reduces a processed event list into the displayed output (all `char`s in order, casing
preserved) and the list of skipped characters.

| ID | Given | Then |
|----|-------|------|
| AO-1 | `[]` | `{ output: "", skipped: [] }` (FR-009). |
| AO-2 | `[press H, press i]` | `{ output: "Hi", skipped: [] }` (FR-004). |
| AO-3 | `[press a, skip €]` | `{ output: "a€", skipped: ["€"] }` (FR-006). |

> NOTE (Principle I): Each row above MUST have a corresponding Gherkin scenario in
> `frontend/features/typing.feature` before implementation begins.
