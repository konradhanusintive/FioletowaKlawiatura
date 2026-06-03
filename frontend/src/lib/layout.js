const REQUIRED_LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');
const REQUIRED_SPACE = ' ';

function key(id, label, chars, row, width = 1) {
  return { id, label, chars, row, width };
}

const ROW0 = 'qwertyuiop'.split('').map((c) => key(`key-${c}`, c, [c], 0));
const ROW1 = 'asdfghjkl'.split('').map((c) => key(`key-${c}`, c, [c], 1));
const ROW2 = [
  ...'zxcvbnm'.split('').map((c) => key(`key-${c}`, c, [c], 2)),
  key('key-comma', ',', [','], 2),
  key('key-period', '.', ['.'], 2),
  key('key-exclaim', '!', ['!'], 2),
  key('key-question', '?', ['?'], 2),
];
const ROW3 = [key('key-space', 'space', [' '], 3, 6)];

export const qwertyLayout = {
  name: 'qwerty',
  keys: [...ROW0, ...ROW1, ...ROW2, ...ROW3],
};

export function validateLayout(layout) {
  const errors = [];

  if (!layout?.name) {
    errors.push('Layout name is required');
    return errors;
  }

  if (!Array.isArray(layout.keys) || layout.keys.length === 0) {
    errors.push('Layout keys are required');
    return errors;
  }

  const charToKey = new Map();
  const rows = new Set();

  for (const k of layout.keys) {
    rows.add(k.row);
    for (const ch of k.chars ?? []) {
      if (charToKey.has(ch)) {
        errors.push(`Duplicate mapping for character "${ch}"`);
      } else {
        charToKey.set(ch, k.id);
      }
    }
  }

  for (const letter of REQUIRED_LETTERS) {
    if (!charToKey.has(letter)) {
      errors.push(`Missing letter key for "${letter}"`);
    }
  }

  if (!charToKey.has(REQUIRED_SPACE)) {
    errors.push('Missing space key');
  }

  const sortedRows = [...rows].sort((a, b) => a - b);
  for (let i = 0; i < sortedRows.length; i += 1) {
    if (sortedRows[i] !== i) {
      errors.push(`Non-contiguous row values: expected row ${i}, found gap`);
      break;
    }
  }

  return errors;
}

export function getRowsFromLayout(layout) {
  const rowMap = new Map();
  for (const k of layout.keys) {
    if (!rowMap.has(k.row)) {
      rowMap.set(k.row, []);
    }
    rowMap.get(k.row).push(k);
  }
  return [...rowMap.entries()]
    .sort(([a], [b]) => a - b)
    .map(([, keys]) => keys);
}
