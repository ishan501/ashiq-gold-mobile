import React from 'react';
import { useTheme } from '@hooks';
import { WebView } from 'react-native-webview';
import { useFocusEffect } from '@react-navigation/native';
import styleSheet from './CalendarStyles';
import { View } from 'native-base';
import { ActivityIndicator, SafeAreaView } from 'react-native';
import useCalendar from './useCalendar';

const CalendarScreen = () => {
  const { styles, colors } = useTheme(styleSheet);
  const { calendarUrl, loading, onWebViewLoad, resetKey, resetWebView } = useCalendar();

  useFocusEffect(
    React.useCallback(() => {
      resetWebView();
    }, [])
  );

  const blockedDomains = [
    'googlesyndication.com',
    'doubleclick.net',
    'adservice.google.com',
    'googleads.g.doubleclick.net',
    'https://googleads.g.doubleclick.net/',
    'https://googleads.g.doubleclick.net/pcs/'
  ];

  return (
    <View style={styles.rootBgContainer}>
      <SafeAreaView style={{ flex: 1 }}>
        <WebView
          key={resetKey}
          source={{ uri: calendarUrl }}
          style={{ flex: 1, backgroundColor: colors.green2 }}
          onLoad={onWebViewLoad}
          startInLoadingState={true}
          javaScriptEnabled={true}
          // onShouldStartLoadWithRequest={(request) => {
          //   // Block requests to ad domains
          //   for (let domain of blockedDomains) {
          //     if (request.url.includes(domain)) {
          //       console.log('Blocked ad:', request.url);
          //       return false; // Block request
          //     }
          //   }
          //   return true;
          // }}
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
              <ActivityIndicator size="large" color={'white'} />
            </View>
          )}
          containerStyle={{ backgroundColor: colors.green2 }}
          androidLayerType="hardware"
        />
      </SafeAreaView>
    </View>
  );
};

export default CalendarScreen;
