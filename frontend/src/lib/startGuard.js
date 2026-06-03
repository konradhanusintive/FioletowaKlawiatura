export function shouldStartPlayback(inputText, isPlaying) {
  if (isPlaying) {
    return false;
  }
  if (!inputText) {
    return false;
  }
  return true;
}
