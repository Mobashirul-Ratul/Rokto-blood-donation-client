"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";

// Small fetch hook: re-runs when `path` changes, exposes reload()
export function useApi<T>(path: string | null, auth = true) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(!!path);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!path) return;
    setLoading(true);
    setError(null);
    try {
      setData(await api<T>(path, { auth }));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, [path, auth]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, reload: load };
}
