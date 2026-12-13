import { describe, expect, it } from 'vitest';
import { getQuickDateOptions } from './date-picker';

describe('journal quick dates', () => {
  it('does not skip Friday when daylight saving starts', () => {
    expect(getQuickDateOptions('2026-03-09').map(({ date }) => date)).toEqual([
      '2026-03-09', '2026-03-06', '2026-03-05', '2026-03-04', '2026-03-03', '2026-03-02',
    ]);
  });

  it('keeps five earlier weekdays when leaving daylight saving time on Sunday', () => {
    expect(getQuickDateOptions('2026-11-01').map(({ date }) => date)).toEqual([
      '2026-10-30', '2026-10-29', '2026-10-28', '2026-10-27', '2026-10-26',
    ]);
  });

  it('distinguishes the previous week across a year boundary', () => {
    const dates = getQuickDateOptions('2027-01-01');
    expect(dates).toHaveLength(7);
    expect(dates[0].label).toBe('today');
    expect(dates[1].label).toBe('yesterday');
    expect(dates[4].label).toBe('Monday');
    expect(dates[5].label).toBe('Previous Friday');
  });
});
