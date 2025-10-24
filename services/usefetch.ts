import { useCallback, useEffect, useRef, useState } from "react";

interface UseFetchOptions<T> {
  autoFetch?: boolean;
  deps?: unknown[];
  onSuccess?: (data: T) => void;
  onError?: (error: Error) => void;
}

export default function useFetch<T>(
  fetchFunction: (signal?: AbortSignal) => Promise<T>,
  options: UseFetchOptions<T> = {},
) {
  const { autoFetch = true, deps = [], onSuccess, onError } = options;

  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const abortController = useRef<AbortController | null>(null);
  const mounted = useRef(true);

  const fetchData = useCallback(async () => {
    // Cancel previous request
    abortController.current?.abort();
    const controller = new AbortController();
    abortController.current = controller;

    setLoading(true);
    setError(null);

    try {
      const result = await fetchFunction(controller.signal);
      if (!mounted.current || controller.signal.aborted) return;

      setData(result);
      onSuccess?.(result);
    } catch (err) {
      if (!mounted.current || controller.signal.aborted) return;

      const error = err instanceof Error ? err : new Error("An unknown error occurred");
      setError(error);
      onError?.(error);
    } finally {
      if (mounted.current && !controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, [fetchFunction, onSuccess, onError]);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (autoFetch) fetchData();
  }, [autoFetch, ...deps]);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      abortController.current?.abort();
    };
  }, []);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
    reset,
  };
}
