export type CanvasInputMode = 'auto' | 'mouse' | 'trackpad';

const INPUT_MODE_KEY = 'cs-atlas-input-mode';

export type WheelLikeEvent = Pick<
  WheelEvent,
  'ctrlKey' | 'deltaMode' | 'deltaX' | 'deltaY'
> & {
  wheelDeltaY?: number;
};

/**
 * Heuristically separates discrete mouse-wheel notches (zoom) from
 * touchpad two-finger scroll streams (pan). Pinch gestures (`ctrlKey`)
 * are handled separately before this helper is consulted.
 */
export function isMouseWheelEvent(e: WheelLikeEvent): boolean {
  if (e.ctrlKey) return false;
  if (e.deltaMode === 1 || e.deltaMode === 2) return true;
  if (e.deltaX !== 0 || e.deltaY === 0) return false;

  if (
    typeof e.wheelDeltaY === 'number' &&
    e.wheelDeltaY !== 0 &&
    Math.abs(e.wheelDeltaY) >= 120 &&
    Math.abs(e.wheelDeltaY) % 120 === 0
  ) {
    return true;
  }

  const absY = Math.abs(e.deltaY);
  if (absY >= 100 && (absY % 100 === 0 || absY % 120 === 0)) {
    return true;
  }

  return false;
}

export function loadInputMode(): CanvasInputMode {
  try {
    const saved = window.localStorage.getItem(INPUT_MODE_KEY);
    if (saved === 'auto' || saved === 'mouse' || saved === 'trackpad') {
      return saved;
    }
  } catch {
    // Ignore storage restriction errors
  }
  return 'auto';
}

export function saveInputMode(mode: CanvasInputMode): void {
  try {
    window.localStorage.setItem(INPUT_MODE_KEY, mode);
  } catch {
    // Ignore storage restriction errors
  }
}
