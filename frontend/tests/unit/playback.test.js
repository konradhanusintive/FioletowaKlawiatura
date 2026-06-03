import { createPlayback, DEFAULT_DELAY_MS } from '../../src/lib/playback.js';

jest.useFakeTimers();

describe('playback', () => {
  const events = [
    { index: 0, char: 'h', type: 'press', keyId: 'key-h' },
    { index: 1, char: 'i', type: 'press', keyId: 'key-i' },
  ];

  it('completes without callbacks', () => {
    const playback = createPlayback(events, { delayMs: 100 });
    playback.start();
    jest.advanceTimersByTime(300);
    expect(playback.getStatus()).toBe('done');
  });

  it('uses default delay when not specified', () => {
    const onStep = jest.fn();
    const playback = createPlayback(events, { onStep });
    playback.start();
    jest.advanceTimersByTime(DEFAULT_DELAY_MS);
    expect(onStep).toHaveBeenCalledTimes(1);
  });

  it('accepts no options argument', () => {
    const playback = createPlayback(events);
    playback.start();
    jest.advanceTimersByTime(DEFAULT_DELAY_MS * 3);
    expect(playback.getStatus()).toBe('done');
  });

  it('starts idle and transitions to playing then done', () => {
    const onStep = jest.fn();
    const onComplete = jest.fn();
    const playback = createPlayback(events, { delayMs: 100, onStep, onComplete });

    expect(playback.getStatus()).toBe('idle');
    playback.start();
    expect(playback.getStatus()).toBe('playing');

    jest.advanceTimersByTime(100);
    expect(onStep).toHaveBeenCalledWith(events[0], 0);

    jest.advanceTimersByTime(100);
    expect(onStep).toHaveBeenCalledWith(events[1], 1);

    jest.advanceTimersByTime(100);
    expect(onComplete).toHaveBeenCalled();
    expect(playback.getStatus()).toBe('done');
  });

  it('does not start when events are empty', () => {
    const playback = createPlayback([], { onStep: jest.fn() });
    playback.start();
    expect(playback.getStatus()).toBe('idle');
  });

  it('stop resets to idle', () => {
    const playback = createPlayback(events, { delayMs: 100, onStep: jest.fn() });
    playback.start();
    playback.stop();
    expect(playback.getStatus()).toBe('idle');
  });

  it('uses configurable delay', () => {
    const onStep = jest.fn();
    const playback = createPlayback(events, { delayMs: 50, onStep });
    playback.start();
    jest.advanceTimersByTime(49);
    expect(onStep).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1);
    expect(onStep).toHaveBeenCalledTimes(1);
  });

  it('returns current index during playback', () => {
    const playback = createPlayback(events, { delayMs: 100, onStep: jest.fn() });
    expect(playback.getCurrentIndex()).toBe(-1);
    playback.start();
    jest.advanceTimersByTime(100);
    expect(playback.getCurrentIndex()).toBe(0);
  });

  it('does not restart when already playing', () => {
    const onStep = jest.fn();
    const playback = createPlayback(events, { delayMs: 100, onStep });
    playback.start();
    playback.start();
    jest.advanceTimersByTime(100);
    expect(onStep).toHaveBeenCalledTimes(1);
  });
});
