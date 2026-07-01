import { describe, expect, it } from 'vitest';

import afterimageTheme from './afterimage';

describe('afterimageTheme', () => {
  it('exposes the approved archival palette and square geometry', () => {
    expect(afterimageTheme.palette.background.default).toBe('#F4F4F1');
    expect(afterimageTheme.palette.text.primary).toBe('#0A0A0A');
    expect(afterimageTheme.shape.borderRadius).toBe(0);
  });
});
