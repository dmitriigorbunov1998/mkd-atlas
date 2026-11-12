import { describe, expect, it } from 'vitest';
import { getInitialTheme, saveTheme, THEME_STORAGE_KEY } from './theme';

function fakeStorage(value: string | null) {
  return { getItem: () => value };
}

describe('getInitialTheme', () => {
  it('returns the stored theme', () => {
    expect(getInitialTheme(fakeStorage('light'), false)).toBe('light');
  });

  it('prefers the stored theme over the system one', () => {
    expect(getInitialTheme(fakeStorage('dark'), true)).toBe('dark');
  });

  it('ignores an invalid stored value', () => {
    expect(getInitialTheme(fakeStorage('blue'), false)).toBe('dark');
  });

  it('uses the light system theme when nothing is stored', () => {
    expect(getInitialTheme(fakeStorage('null'), true)).toBe('light');
  });

  it('defaults to dark when nothing is stored', () => {
    expect(getInitialTheme(fakeStorage('null'), false)).toBe('dark');
  });

  it('falls back to the system theme when storage throws', () => {
    const brokenStorage = {
      getItem: () => {
        throw new Error('storage is unavailable');
      },
    };

    expect(getInitialTheme(brokenStorage, true)).toBe('light');
  });
});

describe('saveTheme', () => {
  it('writes the theme to storage', () => {
    const calls: string[][] = [];
    const storage = {
      setItem: (key: string, value: string) => calls.push([key, value]),
    };

    saveTheme(storage, 'light');

    expect(calls).toEqual([[THEME_STORAGE_KEY, 'light']]);
  });

  it('does not throw when storage is unavailable', () => {
    const brokenStorage = {
      setItem: () => {
        throw new Error('storage is unavailable');
      },
    };

    expect(() => saveTheme(brokenStorage, 'light')).not.toThrow();
  });
});
