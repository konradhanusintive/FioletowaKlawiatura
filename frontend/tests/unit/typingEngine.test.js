import { buildKeyPressSequence, accumulateOutput } from '../../src/lib/typingEngine.js';
import { qwertyLayout } from '../../src/lib/layout.js';

describe('typingEngine', () => {
  describe('buildKeyPressSequence', () => {
    it('TE-1: returns empty array for empty text', () => {
      expect(buildKeyPressSequence('', qwertyLayout)).toEqual([]);
    });

    it('TE-2: maps "hi" to press events in order', () => {
      const events = buildKeyPressSequence('hi', qwertyLayout);
      expect(events).toHaveLength(2);
      expect(events[0]).toMatchObject({ index: 0, char: 'h', type: 'press', keyId: 'key-h' });
      expect(events[1]).toMatchObject({ index: 1, char: 'i', type: 'press', keyId: 'key-i' });
    });

    it('TE-3: handles repeated characters', () => {
      const events = buildKeyPressSequence('ll', qwertyLayout);
      expect(events[0].keyId).toBe('key-l');
      expect(events[1].keyId).toBe('key-l');
    });

    it('TE-4: maps space to space key', () => {
      const events = buildKeyPressSequence('a b', qwertyLayout);
      expect(events[1]).toMatchObject({ char: ' ', type: 'press', keyId: 'key-space' });
    });

    it('TE-5: skips unmapped characters without stopping', () => {
      const events = buildKeyPressSequence('a€', qwertyLayout);
      expect(events[0].type).toBe('press');
      expect(events[1]).toMatchObject({ char: '€', type: 'skip', keyId: null });
    });

    it('TE-6: uppercase maps to lowercase key, preserves char', () => {
      const events = buildKeyPressSequence('Hi', qwertyLayout);
      expect(events[0]).toMatchObject({ char: 'H', type: 'press', keyId: 'key-h' });
    });
  });

  describe('accumulateOutput', () => {
    it('AO-1: empty events yields empty output', () => {
      expect(accumulateOutput([])).toEqual({ output: '', skipped: [] });
    });

    it('AO-2: accumulates press events preserving casing', () => {
      const events = [
        { char: 'H', type: 'press' },
        { char: 'i', type: 'press' },
      ];
      expect(accumulateOutput(events)).toEqual({ output: 'Hi', skipped: [] });
    });

    it('AO-3: tracks skipped characters', () => {
      const events = [
        { char: 'a', type: 'press' },
        { char: '€', type: 'skip' },
      ];
      expect(accumulateOutput(events)).toEqual({ output: 'a€', skipped: ['€'] });
    });
  });
});
