import { useEffect, useRef } from 'react';

/**
 * Returns a ref to attach to an input element so it receives focus
 * automatically whenever `isOpen` transitions to true.
 */
export function useFocusOnOpen(isOpen = true) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const frameId = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => cancelAnimationFrame(frameId);
  }, [isOpen]);

  return inputRef;
}
