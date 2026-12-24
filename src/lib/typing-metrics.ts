/** Existing five-character WPM and character-position accuracy, shared by
 * live stats and final score so completion uses the actual last keystroke. */
export function typingMetrics(
  input: string,
  target: string,
  elapsedSeconds: number,
  finished = false,
) {
  let correctChars = 0;
  for (let i = 0; i < input.length; i++) {
    if (input[i] === target[i]) correctChars++;
  }
  const minutes = Math.max(elapsedSeconds, 1) / 60;
  return {
    correctChars,
    wpm: Math.round(correctChars / 5 / minutes),
    accuracy:
      input.length === 0 ? (finished ? 0 : 100) : Math.round((correctChars / input.length) * 100),
  };
}
