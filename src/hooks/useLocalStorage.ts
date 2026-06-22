import { useCallback, useState } from 'react';

export function useLocalStorage(key: string, initialValue = '') {
  const [storedValue, setStoredValue] = useState(() => {
    return localStorage.getItem(key) ?? initialValue;
  });

  const saveValue = useCallback(
    (value: string) => {
      localStorage.setItem(key, value);
      setStoredValue(value);
    },
    [key]
  );

  return [storedValue, saveValue] as const;
}
