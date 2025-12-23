import React, { type ReactNode, createContext } from 'react';
import { useNetworkState } from '@hooks';

export const NetworkContext = createContext<boolean | null>(null);

type INetworkProvider = {
  children: ReactNode;
};

export const NetworkProvider = (props: INetworkProvider) => {
  const isConnected = useNetworkState();
  return <NetworkContext.Provider value={isConnected}>{props.children}</NetworkContext.Provider>;
};
