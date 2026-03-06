import { useState, useEffect, useCallback } from 'react';

const STORAGE_PREFIX = 'elevetoi_';

export function usePersistedState(key, defaultValue) {
  const fullKey = STORAGE_PREFIX + key;
  
  const [state, setState] = useState(() => {
    try {
      const stored = localStorage.getItem(fullKey);
      if (stored !== null) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Storage read error:', key, e);
    }
    return defaultValue;
  });

  const [loaded, setLoaded] = useState(true); // localStorage is sync, always loaded

  const set = useCallback((fn) => {
    setState(prev => {
      const next = typeof fn === 'function' ? fn(prev) : fn;
      try {
        localStorage.setItem(fullKey, JSON.stringify(next));
      } catch (e) {
        console.warn('Storage write error:', key, e);
      }
      return next;
    });
  }, [fullKey, key]);

  return [state, set, loaded];
}

export function clearAllData() {
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith(STORAGE_PREFIX)) {
      keys.push(key);
    }
  }
  keys.forEach(k => localStorage.removeItem(k));
}
