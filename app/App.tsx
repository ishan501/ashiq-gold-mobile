import { NativeBaseProvider } from 'native-base';
import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import Toast from 'react-native-toast-message';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { FullScreenLoader } from '@components/full-screen-loader';
import { NetworkProvider, ToastConfig } from '@configs';
import { AppConst } from '@constants';
import { AppContainer } from '@navigation';
import { Colors } from '@theme';
import HeadlessNotifications from './HeadlessNotifications';
import { persistor, store } from './redux-tl';

const App = () => {
  useEffect(() => {
    setTimeout(() => {}, AppConst.SPLASH_TIMEOUT);
  });

  return (
    <NativeBaseProvider>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <StatusBar
            translucent
            animated
            barStyle={'light-content'}
            backgroundColor={Colors.light.secondaryGreen}
          />
          <NetworkProvider>
            <AppContainer />
            <FullScreenLoader />
            <Toast config={ToastConfig} type="error" position="bottom" />
            <HeadlessNotifications />
          </NetworkProvider>
        </PersistGate>
      </Provider>
    </NativeBaseProvider>
  );
};

export default App;
