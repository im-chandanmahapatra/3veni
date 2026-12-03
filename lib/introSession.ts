export const INTRO_REPLAY_EVENT = '3veni:replay-intro';

/**
 * Safely wraps carousel indices forward or backward across any slide collection.
 */
export function normalizeSlideIndex(
  currentIndex: number,
  delta: number,
  total: number
): number {
  if (total <= 1) return 0;
  return (((currentIndex + delta) % total) + total) % total;
}

/**
 * Maps horizontal pointer swipe distance to a discrete carousel navigation direction.
 */
export function resolveSwipeAction(
  deltaX: number,
  threshold = 44
): 'next' | 'prev' | null {
  if (Math.abs(deltaX) < threshold) return null;
  return deltaX < 0 ? 'next' : 'prev';
}
