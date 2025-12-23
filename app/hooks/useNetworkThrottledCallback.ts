import { useCallback, useContext } from 'react';
import { Keyboard } from 'react-native';
import { NetworkContext } from '@configs/NetworkConfig';
import { networkErrorToast } from './useNetworkState';
import useThrottledCallback from './useThrottledCallback';

/**
 * `useThrottledCallback` wrapped with network checking.
 *  Prevent invoking function multiple times in given time
 *  As well throws network error if internet connection is not there.
 * @param fn : function to invoke
 * @param deps : dependencies of function
 * @returns function wrapped with useThrottledCallback
 */
const useNetworkThrottledCallback = (fn: (args?: any) => void, deps: any[]) => {
  const isConnected = useContext(NetworkContext);
  const networkWrappedFunction = useCallback(
    (args?: any) => {
      Keyboard?.dismiss();
      if (!isConnected) {
        networkErrorToast();
        return;
      }
      fn(args);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [fn, isConnected, ...deps]
  );

  return useThrottledCallback(networkWrappedFunction, [isConnected, [...deps]]);
};

export default useNetworkThrottledCallback;
