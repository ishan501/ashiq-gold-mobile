import NetInfo from '@react-native-community/netinfo';
import { useEffect, useState } from 'react';
import Toast from 'react-native-toast-message';
import { ToastTypeEnum } from '@configs/ToastConfig';
import { Strings } from '@constants';
import { useDidUpdateEffect } from './useDidUpdateEffect';

type NetworkStateHookReturnType = boolean | null;

export const networkErrorToast = () => {
  Toast.show({
    text1: Strings.APIError.networkError ?? '',
    type: ToastTypeEnum.Error,
    visibilityTime: 2000
  });
};

/**
 * A network state hook that returns the current network state.
 * @returns {NetworkStateHookReturnType} - network is connected or not
 */
export default function useNetworkState(): NetworkStateHookReturnType {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);

  useEffect(() => {
    NetInfo.fetch().then((state) => {
      setIsConnected(state.isConnected);
    });

    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected);
    });
    return () => unsubscribe();
  }, []);

  useDidUpdateEffect(() => {
    if (!isConnected) {
      networkErrorToast();
    }
  }, [isConnected]);

  return isConnected;
}
