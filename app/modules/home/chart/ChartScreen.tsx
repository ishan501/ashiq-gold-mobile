import React from 'react';
import { BackgroundView } from '@components/background-view';
import { Content } from '@components/content';
import { useTheme } from '@hooks';
import { WebView } from 'react-native-webview';
import { useFocusEffect } from '@react-navigation/native';
import styleSheet from './ChartStyles';
import { CustomHeader } from '@components';
import { Strings } from '@constants';
import { View } from 'native-base';
import { ActivityIndicator, SafeAreaView, Text } from 'react-native';
import useChart from './useChart';

const ChartScreen = () => {
  const { styles, colors } = useTheme(styleSheet);
  const { chartUrl, loading, onWebViewLoad, resetKey, resetWebView } = useChart();

  useFocusEffect(
    React.useCallback(() => {
      resetWebView();
    }, [])
  );

  const injectedJS = `
  (function() {
    try {
      // Set TradingView theme to dark
      localStorage.setItem('tradingview.current_theme.name', 'dark');
      // Reload page to apply theme
      location.reload();
    } catch (e) {
      console.error(e);
    }
  }`;

  const injectedJSBeforeLoad = `
  (function() {
    try {
      // Set the cookie for dark theme
      document.cookie = "theme=dark; path=/; domain=.tradingview.com";
    } catch(e) {
      console.error(e);
    }
  })();
`;

  return (
    <View style={styles.rootBgContainer}>
      <SafeAreaView style={{ flex: 1 }}>
        <WebView
          key={resetKey}
          source={{ uri: chartUrl }}
          cacheEnabled={false}
          cacheMode="LOAD_NO_CACHE"
          style={{ flex: 1, backgroundColor: colors.green2 }}
          onLoad={onWebViewLoad}
          injectedJavaScriptBeforeContentLoaded={injectedJSBeforeLoad}
          javaScriptEnabled={true}
          startInLoadingState={true}
          renderLoading={() => (
            <View
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: colors.green2
              }}
            >
              {/* <Text style={{ color: colors.white, fontSize: 16 }}>Loading Chart...</Text>
               */}
              <ActivityIndicator size="large" color={'white'} />
            </View>
          )}
          containerStyle={{ backgroundColor: colors.green2 }}
          androidLayerType="hardware"
        />
        {/* <BackgroundView style={styles.container}>
        <CustomHeader title={Strings.Tabs.chart} />
        <Content style={styles.contentContainer} containerStyle={styles.innerContainer}>
   
        </Content>
      </BackgroundView> */}
      </SafeAreaView>
    </View>
  );
};

export default ChartScreen;
