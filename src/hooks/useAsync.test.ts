import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useAsync } from './useAsync';

const neverResolves = () => new Promise<string>(() => {});
const resolvesWithData = () => Promise.resolve('data');
const rejectsWithError = () => Promise.reject(new Error('boom'));
const rejectsWithString = () => Promise.reject('oops');

describe('useAsync', () => {
  it('starts in the loading state', () => {
    const { result } = renderHook(() => useAsync(neverResolves));

    expect(result.current).toEqual({ status: 'loading' });
  });

  it('returns the data when the promise resolves', async () => {
    const { result } = renderHook(() => useAsync(resolvesWithData));

    await waitFor(() => {
      expect(result.current).toEqual({ status: 'success', data: 'data' });
    });
  });

  it('returns the error when the promise rejects', async () => {
    const { result } = renderHook(() => useAsync(rejectsWithError));

    await waitFor(() => {
      expect(result.current.status).toBe('error');
    });
    expect(result.current).toEqual({
      status: 'error',
      error: new Error('boom'),
    });
  });

  it('wraps a non-Error rejection into an Error', async () => {
    const { result } = renderHook(() => useAsync(rejectsWithString));

    await waitFor(() => {
      expect(result.current.status).toBe('error');
    });
    expect(result.current).toEqual({
      status: 'error',
      error: new Error('oops'),
    });
  });
});
