import _ from 'lodash';
import { useCallback } from 'react';

const THROTTLE_TIMEOUT = 1000;

/**
 * Execute given function immediately on tap and eliminate subsequent function calls till given timeout
 * @param fn : function to invoke
 * @returns function wrapped with useCallback to keep single instance
 */
const useThrottledCallback = (fn: (arg?: any) => void, deps: any[]) => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useCallback(
    _.throttle(fn, THROTTLE_TIMEOUT, {
      leading: true,
      trailing: false
    }),
    [...deps]
  );
};

export default useThrottledCallback;
