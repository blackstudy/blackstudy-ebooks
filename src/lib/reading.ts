const DEFAULT_WORDS_PER_MINUTE = 220;

/**
 * Minutes needed to read a passage. Returns 0 for invalid input and clamps
 * non-empty passages to at least one minute so the UI never says "0 min".
 */
export function readingMinutes(
  words: number,
  wordsPerMinute = DEFAULT_WORDS_PER_MINUTE,
): number {
  if (!Number.isFinite(words) || words <= 0) return 0;
  if (!Number.isFinite(wordsPerMinute) || wordsPerMinute <= 0) return 0;
  return Math.max(1, Math.round(words / wordsPerMinute));
}

/**
 * Whole-number progress, clamped to 0..100. `total` is in the same unit as
 * `current` (pages, characters or words); the caller owns the unit.
 */
export function progressPercent(current: number, total: number): number {
  if (!Number.isFinite(current) || !Number.isFinite(total) || total <= 0) {
    return 0;
  }
  return Math.min(100, Math.max(0, Math.round((current / total) * 100)));
}
