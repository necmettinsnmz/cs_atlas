import { describe, expect, it } from 'vitest';
import { isMouseWheelEvent } from '../inputMode';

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

  it('treats trackpad vertical/diagonal smooth deltas as trackpad pan', () => {
    expect(
      isMouseWheelEvent({
        ctrlKey: false,
        deltaMode: 0,
        deltaX: 0,
        deltaY: 14,
        wheelDeltaY: -42,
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
