import { shouldStartPlayback } from '../../src/lib/startGuard.js';

describe('shouldStartPlayback', () => {
  it('returns false when already playing', () => {
    expect(shouldStartPlayback('hi', true)).toBe(false);
  });

  it('returns false when input is empty', () => {
    expect(shouldStartPlayback('', false)).toBe(false);
  });

  it('returns true when input exists and not playing', () => {
    expect(shouldStartPlayback('hi', false)).toBe(true);
  });
});
