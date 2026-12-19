import { useEffect, useState } from "react";

// useState that persists to localStorage (safe if storage is unavailable)
export function useLocalState(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const s = localStorage.getItem(key);
      if (s) return { ...initial, ...JSON.parse(s) };
    } catch {}
    return initial;
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);
  return [value, setValue];
}
