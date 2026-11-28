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
 * touchpad two-finger scroll streams (pan), resilient to Chrome/Edge
 * page-zoom & Windows DPI scaling.
 */
export function isMouseWheelEvent(e: WheelLikeEvent): boolean {
  if (e.ctrlKey) return false;
  if (e.deltaMode === 1 || e.deltaMode === 2) return true;
  if (e.deltaX !== 0 || e.deltaY === 0) return false;

  const absY = Math.abs(e.deltaY);
  const absWD =
    typeof e.wheelDeltaY === 'number' && Number.isFinite(e.wheelDeltaY)
      ? Math.abs(e.wheelDeltaY)
      : 0;

  // Chromium trackpads emit wheelDeltaY ≈ -3 * deltaY (even if a fast swipe hits wheelDeltaY=120 at deltaY=40)
  if (absWD > 0 && Math.abs(absWD - absY * 3) <= 1.5 && absY < 85) {
    return false;
  }

  // Classic discrete mouse wheel tick (120 multiples in wheelDeltaY)
  if (absWD >= 120 && absWD % 120 === 0) {
    return true;
  }

  // Browser zoom (e.g. Chrome 125%/150% or DPI scaling) can shrink deltaY to ~53.33–80px
  // or scale wheelDeltaY away from 120 multiples; physical wheel ratio stays below ~2.6x
  if (absY >= 48 && (absWD === 0 || absWD / absY < 2.6)) {
    return true;
  }

  return false;
}

/**
 * Tracks continuous wheel gestures across short bursts so a fast mid-swipe
 * trackpad spike stays locked to pan while a fresh mouse notch after an idle
 * gap zooms cleanly.
 */
export function createWheelGestureClassifier(gestureTimeoutMs = 160) {
  let lastTime = -Infinity;
  let activeKind: 'mouse' | 'trackpad' | null = null;

  return {
    classify(
      e: WheelLikeEvent,
      now: number = typeof performance !== 'undefined' ? performance.now() : Date.now(),
    ): 'mouse' | 'trackpad' {
      if (e.deltaX !== 0) {
        activeKind = 'trackpad';
        lastTime = now;
        return 'trackpad';
      }

      if (activeKind !== null && now - lastTime <= gestureTimeoutMs) {
        if (activeKind === 'trackpad') {
          if (e.deltaMode !== 0) {
            activeKind = 'mouse';
          }
          lastTime = now;
          return activeKind;
        }
        // Inside an ongoing mouse wheel spin: flip to trackpad only on tiny 3x micro-deltas
        const absY = Math.abs(e.deltaY);
        const absWD = typeof e.wheelDeltaY === 'number' ? Math.abs(e.wheelDeltaY) : 0;
        if (absY < 20 && absWD > 0 && Math.abs(absWD - absY * 3) <= 1.5) {
          activeKind = 'trackpad';
        } else if (isMouseWheelEvent(e)) {
          activeKind = 'mouse';
        }
        lastTime = now;
        return activeKind;
      }

      activeKind = isMouseWheelEvent(e) ? 'mouse' : 'trackpad';
      lastTime = now;
      return activeKind;
    },
    reset() {
      lastTime = -Infinity;
      activeKind = null;
    },
  };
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
