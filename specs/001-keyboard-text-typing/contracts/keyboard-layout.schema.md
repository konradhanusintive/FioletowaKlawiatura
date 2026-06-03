# Contract: Keyboard Layout Schema (`frontend/src/lib/layout.js`)

Defines the data-driven shape every keyboard layout must satisfy (Principle V). v1 ships a single
`qwerty` layout, but the renderer and key map depend only on this schema, not on hard-coded keys.

## Shape

```json
{
  "name": "qwerty",
  "keys": [
    { "id": "key-q", "label": "q", "chars": ["q"], "row": 0, "width": 1 },
    { "id": "key-space", "label": "space", "chars": [" "], "row": 3, "width": 6 },
    { "id": "key-comma", "label": ",", "chars": [","], "row": 2, "width": 1 }
  ]
}
```

## Field rules

| Field | Required | Rule |
|-------|----------|------|
| `name` | yes | Non-empty unique layout id. |
| `keys` | yes | Array of key descriptors; MUST cover `a`–`z`, `" "` (space), and common punctuation (FR-001). |
| `keys[].id` | yes | Unique within the layout. |
| `keys[].label` | yes | Display text. |
| `keys[].chars` | yes | Non-empty; each character globally unique across the layout. |
| `keys[].row` | yes | 0-based, contiguous from 0. |
| `keys[].width` | no | Defaults to `1`. |

## Validation contract (`validateLayout(layout) → string[]`)

Returns an array of human-readable error messages; empty array means valid.

| ID | Given | Then |
|----|-------|------|
| KL-1 | a layout missing any `a`–`z` or space | reports the missing character(s). |
| KL-2 | two keys sharing a character in `chars` | reports the duplicate mapping. |
| KL-3 | non-contiguous `row` values | reports the row gap. |
| KL-4 | a fully valid `qwerty` layout | returns `[]`. |

## Character map derivation (`buildCharMap(layout) → Map<string, keyId>`)

Produces a lookup from character → owning `keyId`. Lowercases letters for lookup so uppercase
input resolves to the lowercase key (Edge Case). Used by the typing engine.
