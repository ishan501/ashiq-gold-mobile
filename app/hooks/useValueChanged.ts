import React, { useEffect, useRef } from 'react';

/**
 * previous hook to compare current and previous value changed or not
 * @param {boolean} value - previous and current value same or not.
 * @returns {T | undefined} - the previous value of the state variable.
 */
export default function useValueChanged<T>(value: T): boolean {
  const isInitialized = useRef(false);
  const ref: React.MutableRefObject<T | undefined> = useRef<T>();
  const previousRef: React.MutableRefObject<T | undefined> = useRef<T>();
  const isValueChanged = useRef<boolean>(false);
  useEffect(() => {
    if (value === undefined) return;
    if (!isInitialized.current) {
      isInitialized.current = true;
      ref.current = value;
      previousRef.current = undefined;
      isValueChanged.current = false;
    } else {
      previousRef.current = ref.current;
      ref.current = value;
      isValueChanged.current = previousRef?.current !== value ?? false;
    }
  });

  if (value === undefined) return false;

  return isValueChanged.current;
}
