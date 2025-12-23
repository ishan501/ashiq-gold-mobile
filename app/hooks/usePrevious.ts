import React, { useRef } from 'react';

/**
 * previous hook to get the previous value of a state variable.
 * @param {T} value - the value to get the previous value of.
 * @returns {T | undefined} - the previous value of the state variable.
 */
export default function usePrevious<T>(value: T, reset = false): T | undefined {
  const isInitialized = useRef(false);
  const ref: React.MutableRefObject<T | undefined> = useRef<T>();
  const previousRef: React.MutableRefObject<T | undefined> = useRef<T>();

  if (reset) {
    previousRef.current = undefined;
    return undefined;
  }
  if (!isInitialized.current) {
    isInitialized.current = true;
    ref.current = value;
    previousRef.current = undefined;
  } else {
    previousRef.current = ref.current;
    ref.current = value;
  }

  return previousRef.current;
}
