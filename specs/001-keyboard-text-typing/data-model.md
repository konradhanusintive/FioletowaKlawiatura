# Phase 1 Data Model: On-Screen Keyboard Text Typing

All entities are in-memory (no persistence in v1). Types are described language-agnostically.

## Entity: KeyDescriptor

A single key on the keyboard, defined as layout data.

| Field | Type | Rules |
|-------|------|-------|
| `id` | string | Unique within a layout (e.g. `"key-a"`, `"key-space"`). |
| `label` | string | Text shown on the key (e.g. `"a"`, `"space"`, `","`). |
| `chars` | string[] | Characters this key produces (e.g. `["a"]`; space key → `[" "]`). |
| `row` | integer | 0-based row index for layout rendering. |
| `width` | number | Relative width units (default `1`; space bar wider). |

**Validation**: `chars` must be non-empty; every character appears in at most one key's `chars`
across the layout (uniqueness of mapping).

## Entity: KeyboardLayout

The data-driven definition consumed by both the renderer and the key map.

| Field | Type | Rules |
|-------|------|-------|
| `name` | string | Layout identifier (v1: `"qwerty"`). |
| `keys` | KeyDescriptor[] | Must include A–Z, space, and common punctuation (FR-001). |

**Validation**: No two keys map the same character; rows are contiguous starting at 0.

## Entity: InputText

The text the user supplies to be typed.

| Field | Type | Rules |
|-------|------|-------|
| `value` | string | May be empty (empty → no-op, FR-010). Ordered sequence of characters. |

## Entity: KeyPressEvent

One step in the playback sequence produced by the typing engine.

| Field | Type | Rules |
|-------|------|-------|
| `index` | integer | 0-based position of the source character in `InputText.value`. |
| `char` | string | The source character. |
| `type` | enum | `"press"` (mapped) or `"skip"` (no key for this character, FR-006). |
| `keyId` | string \| null | Target key id for `"press"`; `null` for `"skip"`. |

**Derivation rule**: For each character, look up the owning key via the layout's character map.
Found → `press` with that `keyId`; not found → `skip` with `keyId = null`. Casing is normalized
for lookup (uppercase letter maps to its letter key) but the original character is preserved in
`char` and in the accumulated output (Edge Cases).

## Entity: PlaybackState

Tracks progress of a playback run (UI state).

| Field | Type | Rules |
|-------|------|-------|
| `events` | KeyPressEvent[] | Full sequence derived from the input text. |
| `currentIndex` | integer | -1 before start; advances through `events`. |
| `output` | string | Accumulated characters for all processed `press`/`skip` steps, preserving casing. |
| `skipped` | string[] | Characters that were skipped, for user feedback. |
| `status` | enum | `"idle"` \| `"playing"` \| `"done"`. |

**State transitions**:

- `idle` → `playing`: user starts playback with non-empty input (FR-007). Empty input stays
  `idle` (FR-010).
- `playing` → `playing`: each step highlights `events[currentIndex].keyId` (if `press`),
  appends `char` to `output`, records skips; `currentIndex` advances.
- `playing` → `done`: when `currentIndex` reaches the end of `events`.
- Before any start, no key is highlighted and `output` is empty (FR-008/FR-009).

## Relationships

- `KeyboardLayout` *contains* many `KeyDescriptor`.
- `typingEngine(InputText, KeyboardLayout)` *produces* an ordered list of `KeyPressEvent`.
- `PlaybackState` *consumes* the `KeyPressEvent[]` to drive highlighting and `output`.
