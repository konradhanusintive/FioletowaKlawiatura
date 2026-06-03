import { buildCharMap, lookupKeyId } from '../../src/lib/keyMap.js';
import { qwertyLayout } from '../../src/lib/layout.js';

describe('keyMap', () => {
  const charMap = buildCharMap(qwertyLayout);

  it('maps lowercase letters to key ids', () => {
    expect(lookupKeyId(charMap, 'h')).toBe('key-h');
    expect(lookupKeyId(charMap, 'i')).toBe('key-i');
  });

  it('maps uppercase letters to lowercase key ids', () => {
    expect(lookupKeyId(charMap, 'H')).toBe('key-h');
  });

  it('maps space to space key', () => {
    expect(lookupKeyId(charMap, ' ')).toBe('key-space');
  });

  it('returns null for unmapped characters', () => {
    expect(lookupKeyId(charMap, '€')).toBeNull();
  });

  it('maps uppercase chars defined in layout', () => {
    const customMap = buildCharMap({
      name: 'custom',
      keys: [{ id: 'key-A', label: 'A', chars: ['A'], row: 0 }],
    });
    expect(lookupKeyId(customMap, 'A')).toBe('key-A');
  });
});
