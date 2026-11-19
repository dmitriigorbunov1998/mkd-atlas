import { useEffect, useState } from 'react';

export type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'error'; error: Error }
  | { status: 'success'; data: T };

type Result<T> = {
  load: () => Promise<T>;
  state: AsyncState<T>;
};

const LOADING: AsyncState<never> = { status: 'loading' };

function toError(value: unknown): Error {
  return value instanceof Error ? value : new Error(String(value));
}

export function useAsync<T>(load: () => Promise<T>): AsyncState<T> {
  const [result, setResult] = useState<Result<T> | null>(null);

  useEffect(() => {
    let cancelled = false;

    load().then(
      (data) => {
        if (!cancelled) {
          setResult({ load, state: { status: 'success', data } });
        }
      },
      (error: unknown) => {
        if (!cancelled) {
          setResult({
            load,
            state: { status: 'error', error: toError(error) },
          });
        }
      },
    );

    return () => {
      cancelled = true;
    };
  }, [load]);

  if (result === null || result.load !== load) {
    return LOADING;
  }

  return result.state;
}
