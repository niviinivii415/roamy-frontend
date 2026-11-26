import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../services/api";

// Runs an async service call and tracks loading / error / data.
export default function useApi(fn, deps = [], { immediate = true } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState("");

  const run = useCallback(async (...args) => {
    setLoading(true);
    setError("");
    try {
      const result = await fn(...args);
      setData(result);
      return result;
    } catch (e) {
      setError(errorMessage(e));
      return null;
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => { if (immediate) run(); }, [run, immediate]);
  return { data, loading, error, run, setData };
}
