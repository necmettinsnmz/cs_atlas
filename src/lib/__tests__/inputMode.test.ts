import { describe, expect, it } from 'vitest';
import { createWheelGestureClassifier, isMouseWheelEvent } from '../inputMode';

describe('Canvas Wheel Input Detection', () => {
  it('treats Chromium Windows discrete mouse wheel notches as mouse zoom', () => {
    expect(
      isMouseWheelEvent({
        ctrlKey: false,
        deltaMode: 0,
        deltaX: 0,
        deltaY: 100,
        wheelDeltaY: -120,
      }),
    ).toBe(true);

    expect(
      isMouseWheelEvent({
        ctrlKey: false,
        deltaMode: 0,
        deltaX: 0,
        deltaY: -120,
        wheelDeltaY: 120,
      }),
    ).toBe(true);
  });

  it('detects mouse wheels even under Chrome 125%/150% page zoom or DPI scaling', () => {
    // 125% zoom where deltaY becomes 80px and wheelDeltaY may be -120 or -96
    expect(
      isMouseWheelEvent({
        ctrlKey: false,
        deltaMode: 0,
        deltaX: 0,
        deltaY: 80,
        wheelDeltaY: -120,
      }),
    ).toBe(true);

    expect(
      isMouseWheelEvent({
        ctrlKey: false,
        deltaMode: 0,
        deltaX: 0,
        deltaY: 80,
        wheelDeltaY: -96,
      }),
    ).toBe(true);

    // 150% zoom / 2-line Windows setting (~53.33px or ~66.67px)
    expect(
      isMouseWheelEvent({
        ctrlKey: false,
        deltaMode: 0,
        deltaX: 0,
        deltaY: 53.33,
        wheelDeltaY: -120,
      }),
    ).toBe(true);

    expect(
      isMouseWheelEvent({
        ctrlKey: false,
        deltaMode: 0,
        deltaX: 0,
        deltaY: 66.67,
        wheelDeltaY: -120,
      }),
    ).toBe(true);
  });

  it('treats Firefox line-mode mouse wheel events as mouse zoom', () => {
    expect(
      isMouseWheelEvent({
        ctrlKey: false,
        deltaMode: 1,
        deltaX: 0,
        deltaY: 3,
      }),
    ).toBe(true);
  });

  it('treats trackpad smooth deltas (including fast 3x ratio swipes) as trackpad pan', () => {
    expect(
      isMouseWheelEvent({
        ctrlKey: false,
        deltaMode: 0,
        deltaX: 0,
        deltaY: 14,
        wheelDeltaY: -42,
      }),
    ).toBe(false);

    // Fast trackpad swipe hitting wheelDeltaY=-120 at deltaY=40 (exact 3x ratio)
    expect(
      isMouseWheelEvent({
        ctrlKey: false,
        deltaMode: 0,
        deltaX: 0,
        deltaY: 40,
        wheelDeltaY: -120,
      }),
    ).toBe(false);

    // Very fast trackpad swipe hitting deltaY >= 120 at exact 3x ratio
    expect(
      isMouseWheelEvent({
        ctrlKey: false,
        deltaMode: 0,
        deltaX: 0,
        deltaY: 120,
        wheelDeltaY: -360,
      }),
    ).toBe(false);

    expect(
      isMouseWheelEvent({
        ctrlKey: false,
        deltaMode: 0,
        deltaX: 8,
        deltaY: 12,
        wheelDeltaY: -120,
      }),
    ).toBe(false);
  });

  it('locks continuous trackpad swipes across inertia spikes and resets after pause', () => {
    const classifier = createWheelGestureClassifier(160);

    // Trackpad gesture starts gently
    expect(
      classifier.classify({ ctrlKey: false, deltaMode: 0, deltaX: 0, deltaY: 10, wheelDeltaY: -30 }, 1000),
    ).toBe('trackpad');

    // Fast mid-swipe spike 16ms later stays locked to trackpad pan
    expect(
      classifier.classify({ ctrlKey: false, deltaMode: 0, deltaX: 0, deltaY: 60, wheelDeltaY: -180 }, 1016),
    ).toBe('trackpad');

    // After 250ms idle pause, a Chrome-zoomed mouse notch switches cleanly to mouse zoom
    expect(
      classifier.classify({ ctrlKey: false, deltaMode: 0, deltaX: 0, deltaY: 80, wheelDeltaY: -96 }, 1266),
    ).toBe('mouse');
  });

  it('never classifies ctrlKey pinch gestures as discrete mouse wheel', () => {
    expect(
      isMouseWheelEvent({
        ctrlKey: true,
        deltaMode: 0,
        deltaX: 0,
        deltaY: -120,
        wheelDeltaY: 120,
      }),
    ).toBe(false);
  });
});
