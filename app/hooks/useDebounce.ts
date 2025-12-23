import _ from 'lodash';
import { useCallback } from 'react';

const DEBOUNCE_TIMEOUT = 500;

/**
 * Execute given function immediately on tap and eliminate subsequent function calls till given timeout
 * @param fn : function to invoke
 * @returns function wrapped with useCallback to keep single instance
 */
const useDebounce = (fn: (arg?: any) => void) => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useCallback(
    _.throttle(fn, DEBOUNCE_TIMEOUT, {
      leading: false,
      trailing: true
    }),
    []
  );
};

export default useDebounce;
