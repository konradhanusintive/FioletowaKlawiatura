const DEFAULT_DELAY_MS = 200;

export function createPlayback(events, { delayMs = DEFAULT_DELAY_MS, onStep, onComplete } = {}) {
  let status = 'idle';
  let currentIndex = -1;
  let timerId = null;

  function clearTimer() {
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
  }

  function finish() {
    clearTimer();
    status = 'done';
    onComplete?.();
  }

  function step() {
    currentIndex += 1;
    if (currentIndex >= events.length) {
      finish();
      return;
    }

    const event = events[currentIndex];
    onStep?.(event, currentIndex);

    timerId = setTimeout(step, delayMs);
  }

  return {
    start() {
      if (status === 'playing' || events.length === 0) {
        if (events.length === 0) {
          status = 'idle';
        }
        return;
      }
      clearTimer();
      status = 'playing';
      currentIndex = -1;
      timerId = setTimeout(step, delayMs);
    },
    stop() {
      clearTimer();
      status = 'idle';
    },
    getStatus() {
      return status;
    },
    getCurrentIndex() {
      return currentIndex;
    },
  };
}

export { DEFAULT_DELAY_MS };
