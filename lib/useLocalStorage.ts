'use client';

import { useCallback, useSyncExternalStore } from 'react';

const listenersByKey = new Map<string, Set<() => void>>();

function subscribe(key: string, callback: () => void) {
  let listeners = listenersByKey.get(key);
  if (!listeners) {
    listeners = new Set();
    listenersByKey.set(key, listeners);
  }
  listeners.add(callback);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === key) {
      callback();
    }
  };
  window.addEventListener('storage', handleStorage);

  return () => {
    listeners?.delete(callback);
    window.removeEventListener('storage', handleStorage);
  };
}

function notify(key: string) {
  const listeners = listenersByKey.get(key);
  if (listeners) {
    listeners.forEach((cb) => cb());
  }
}

function readSnapshot(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  const raw = useSyncExternalStore(
    useCallback((onStoreChange) => subscribe(key, onStoreChange), [key]),
    useCallback(() => readSnapshot(key), [key]),
    () => null
  );

  let value: T = initialValue;
  if (raw !== null) {
    try {
      value = JSON.parse(raw) as T;
    } catch {
      value = initialValue;
    }
  }

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      let current: T = initialValue;
      const existingRaw = readSnapshot(key);
      if (existingRaw !== null) {
        try {
          current = JSON.parse(existingRaw) as T;
        } catch {
          current = initialValue;
        }
      }
      const resolved = next instanceof Function ? next(current) : next;
      try {
        window.localStorage.setItem(key, JSON.stringify(resolved));
      } catch {
        // Ignore quota or storage restrictions
      }
      notify(key);
    },
    [key, initialValue]
  );

  return [value, setValue];
}
