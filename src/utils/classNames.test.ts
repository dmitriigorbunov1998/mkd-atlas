import { describe, expect, it } from 'vitest';
import { classNames } from './classNames';

describe('classNames', () => {
  it('joins class names with a space', () => {
    expect(classNames('a', 'b')).toBe('a b');
  });

  it('skips empty and falsy values', () => {
    expect(classNames('a', false, null, undefined, '', 'b')).toBe('a b');
  });

  it('returns an empty string when there is nothing to join', () => {
    expect(classNames()).toBe('');
  });
});
