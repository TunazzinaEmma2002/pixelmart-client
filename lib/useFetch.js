"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "./api";

/** const { data, loading, error, reload, pagination } = useFetch("/products", { params, auth }) */
export function useFetch(path, { params, auth = false, enabled = true } = {}) {
  const [state, setState] = useState({ data: null, loading: enabled, error: null, pagination: null, raw: null });
  const key = JSON.stringify([path, params, auth]);
  const seq = useRef(0);

  const run = useCallback(async () => {
    if (!enabled || !path) return;
    const my = ++seq.current;
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const r = await api(path, { params, auth });
      if (my === seq.current) setState({ data: r.data ?? null, pagination: r.pagination || null, loading: false, error: null, raw: r });
    } catch (e) {
      if (my === seq.current) setState((s) => ({ ...s, loading: false, error: e }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, enabled]);

  useEffect(() => { run(); }, [run]);
  return { ...state, reload: run };
}
