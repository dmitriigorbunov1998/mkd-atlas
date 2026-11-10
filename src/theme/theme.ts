export type Theme = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'atlas-theme';

function isTheme(value: unknown): value is Theme {
  return value === 'dark' || value === 'light';
}

export function getInitialTheme(
  storage: Pick<Storage, 'getItem'>,
  systemPrefersLight: boolean,
): Theme {
  try {
    const stored = storage.getItem(THEME_STORAGE_KEY);

    if (isTheme(stored)) {
      return stored;
    }
  } catch {
    // Storage can be unavailable (private mode, blocked cookies): ignore it.
  }

  return systemPrefersLight ? 'light' : 'dark';
}

export function saveTheme(
  storage: Pick<Storage, 'setItem'>,
  theme: Theme,
): void {
  try {
    storage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // The choice just will not be remembered.
  }
}
