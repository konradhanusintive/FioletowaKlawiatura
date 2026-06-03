export function buildCharMap(layout) {
  const map = new Map();

  for (const k of layout.keys) {
    for (const ch of k.chars) {
      const lookup = ch >= 'A' && ch <= 'Z' ? ch.toLowerCase() : ch;
      map.set(lookup, k.id);
      if (ch !== lookup) {
        map.set(ch, k.id);
      }
    }
  }

  return map;
}

export function lookupKeyId(charMap, char) {
  const lookup = char >= 'A' && char <= 'Z' ? char.toLowerCase() : char;
  return charMap.get(lookup) ?? null;
}
