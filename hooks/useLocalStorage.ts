import { useCallback, useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState<T>(defaultValue);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const stored = window.localStorage.getItem(key);
      if (stored) {
        setValue(JSON.parse(stored) as T);
      }
    } catch (error) {
      console.error(`Failed to read ${key} from localStorage`, error);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const updateValue = useCallback(
    (updater: T | ((prev: T) => T)) => {
      setValue((previous) => {
        const nextValue =
          typeof updater === "function"
            ? (updater as (prev: T) => T)(previous)
            : updater;
        if (typeof window !== "undefined") {
          try {
            window.localStorage.setItem(key, JSON.stringify(nextValue));
          } catch (error) {
            console.error(`Failed to write ${key} to localStorage`, error);
          }
        }
        return nextValue;
      });
    },
    [key],
  );

  return [value, updateValue] as const;
}
