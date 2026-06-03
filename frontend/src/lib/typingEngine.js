import { buildCharMap, lookupKeyId } from './keyMap.js';

export function buildKeyPressSequence(text, layout) {
  if (!text) {
    return [];
  }

  const charMap = buildCharMap(layout);

  return [...text].map((char, index) => {
    const keyId = lookupKeyId(charMap, char);
    if (keyId) {
      return { index, char, type: 'press', keyId };
    }
    return { index, char, type: 'skip', keyId: null };
  });
}

export function accumulateOutput(events) {
  let output = '';
  const skipped = [];

  for (const event of events) {
    output += event.char;
    if (event.type === 'skip') {
      skipped.push(event.char);
    }
  }

  return { output, skipped };
}
