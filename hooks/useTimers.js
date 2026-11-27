'use client';
import { useCallback, useEffect, useRef } from 'react';

/** setTimeout helpers that scale with `speed` and are cleared on unmount. */
export default function useTimers(speed = 1) {
  const ids = useRef([]);
  const later = useCallback(
    (fn, ms) => {
      const id = setTimeout(fn, ms * speed);
      ids.current.push(id);
      return id;
    },
    [speed]
  );
  const clear = useCallback(() => {
    ids.current.forEach(clearTimeout);
    ids.current = [];
  }, []);
  useEffect(() => clear, [clear]);
  return { later, clear };
}
