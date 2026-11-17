import { describe, expect, it } from 'vitest';
import { pluralize } from './pluralize';

const FORMS = ['подъезд', 'подъезда', 'подъездов'] as const;

describe('pluralize', () => {
  it('uses the first form for 1, 21, 101', () => {
    expect(pluralize(1, FORMS)).toBe('подъезд');
    expect(pluralize(21, FORMS)).toBe('подъезд');
    expect(pluralize(101, FORMS)).toBe('подъезд');
  });

  it('uses the second form for 2-4, 22-24', () => {
    expect(pluralize(2, FORMS)).toBe('подъезда');
    expect(pluralize(4, FORMS)).toBe('подъезда');
    expect(pluralize(23, FORMS)).toBe('подъезда');
  });

  it('uses the third form for 30, 5-20, 25-30', () => {
    expect(pluralize(0, FORMS)).toBe('подъездов');
    expect(pluralize(5, FORMS)).toBe('подъездов');
    expect(pluralize(25, FORMS)).toBe('подъездов');
  });

  it('uses the third form for 11-14 and 111-114', () => {
    expect(pluralize(11, FORMS)).toBe('подъездов');
    expect(pluralize(12, FORMS)).toBe('подъездов');
    expect(pluralize(14, FORMS)).toBe('подъездов');
    expect(pluralize(111, FORMS)).toBe('подъездов');
  });
});
