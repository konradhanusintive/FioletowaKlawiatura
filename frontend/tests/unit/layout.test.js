import { qwertyLayout, validateLayout } from '../../src/lib/layout.js';

describe('layout', () => {
  it('KL-4: validates a fully valid qwerty layout', () => {
    expect(validateLayout(qwertyLayout)).toEqual([]);
  });

  it('reports missing layout name', () => {
    expect(validateLayout({})).toContain('Layout name is required');
  });

  it('reports missing keys array', () => {
    expect(validateLayout({ name: 'x' })).toContain('Layout keys are required');
    expect(validateLayout({ name: 'x', keys: [] })).toContain('Layout keys are required');
  });

  it('KL-1: reports missing letter keys', () => {
    const incomplete = {
      name: 'bad',
      keys: qwertyLayout.keys.filter((k) => !k.chars.includes('z')),
    };
    const errors = validateLayout(incomplete);
    expect(errors.some((e) => e.includes('Missing letter key for "z"'))).toBe(true);
  });

  it('KL-1: reports missing space key', () => {
    const noSpace = {
      name: 'bad',
      keys: qwertyLayout.keys.filter((k) => k.id !== 'key-space'),
    };
    const errors = validateLayout(noSpace);
    expect(errors.some((e) => e.includes('Missing space key'))).toBe(true);
  });

  it('KL-2: reports duplicate character mapping', () => {
    const duplicate = {
      name: 'dup',
      keys: [
        { id: 'a1', label: 'a', chars: ['a'], row: 0 },
        { id: 'a2', label: 'a', chars: ['a'], row: 0 },
      ],
    };
    const errors = validateLayout(duplicate);
    expect(errors.some((e) => e.includes('Duplicate mapping'))).toBe(true);
  });

  it('handles keys with undefined chars array', () => {
    const missingChars = {
      name: 'no-chars',
      keys: [{ id: 'k1', label: 'x', row: 0 }],
    };
    const errors = validateLayout(missingChars);
    expect(errors.length).toBeGreaterThan(0);
  });

  it('KL-3: reports non-contiguous row values', () => {
    const gapRows = {
      name: 'gap',
      keys: [
        { id: 'k1', label: 'a', chars: ['a'], row: 0 },
        { id: 'k2', label: 'b', chars: ['b'], row: 2 },
      ],
    };
    const errors = validateLayout(gapRows);
    expect(errors.some((e) => e.includes('Non-contiguous row'))).toBe(true);
  });
});

describe('getRowsFromLayout', () => {
  it('groups keys by row', async () => {
    const { getRowsFromLayout } = await import('../../src/lib/layout.js');
    const rows = getRowsFromLayout(qwertyLayout);
    expect(rows.length).toBeGreaterThan(0);
    expect(rows[0].every((k) => k.row === 0)).toBe(true);
  });
});
