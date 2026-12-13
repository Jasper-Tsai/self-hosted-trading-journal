import { afterEach, describe, expect, it, vi } from 'vitest';
import { getChicagoDateString, getTodayString, getYesterdayString } from './utils';

afterEach(() => { vi.useRealTimers(); });

describe('Chicago calendar days, not host-local 24 hour offsets', () => {
  it.each([
    // Chicago has just crossed midnight after the 23-hour day, or is still
    // on the 25-hour day. A UTC/Taipei host cannot use its own setDate here.
    ['2026-03-09T05:30:00Z', '2026-03-09', '2026-03-08', '2026-03-07'],
    ['2026-11-02T05:30:00Z', '2026-11-01', '2026-10-31', '2026-10-30'],
    ['2024-03-01T06:00:00Z', '2024-03-01', '2024-02-29', '2024-02-28'],
    ['2027-01-01T06:00:00Z', '2027-01-01', '2026-12-31', '2026-12-30'],
  ])('uses Chicago dates at %s', (instant, today, yesterday, before) => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(instant));
    expect(getTodayString()).toBe(today);
    expect(getChicagoDateString()).toBe(today);
    expect(getYesterdayString()).toBe(yesterday);
    expect(getChicagoDateString(-1)).toBe(yesterday);
    expect(getChicagoDateString(-2)).toBe(before);
  });
});
