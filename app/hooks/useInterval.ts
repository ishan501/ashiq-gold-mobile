import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import { useCallback, useEffect, useRef } from 'react';
import useAppState from './useAppState';

/**
 * A interval hook that allows you to use setInterval() in a functional way.
 * @param {() => void} callback - the function to call every delay milliseconds
 * @param {number} delay - the number of milliseconds to wait before calling the callback
 * @returns None
 */
export default function useInterval(callback: () => void, delay: number): void {
  const savedCallback = useRef<() => void>();
  const intervalId = useRef<any>();
  const isFocused = useIsFocused();

  const tick = useCallback(() => {
    savedCallback.current?.();
  }, []);

  /**
   * A function that is called every time the interval is updated.
   */
  const initializeInterval = useCallback(() => {
    intervalId.current = setInterval(tick, delay);
    return () => clearInterval(intervalId.current);
  }, [delay, tick]);

  useFocusEffect(initializeInterval);

  useAppState({
    onBackground: () => {
      if (intervalId.current) {
        clearInterval(intervalId.current);
      }
    },
    onForeground: () => {
      if (intervalId.current && isFocused) {
        clearInterval(intervalId.current);
        intervalId.current = setInterval(tick, delay);
      }
    }
  });

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);
}
