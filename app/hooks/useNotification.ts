import notifee, { AndroidImportance, EventType } from '@notifee/react-native';
import messaging, { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
import { useCallback, useEffect, useState } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';
import { useMMKVBoolean } from 'react-native-mmkv';
import { MMKVKeys } from '@constants';
import { Colors, globalMetrics } from '@theme';

export const onMessageReceived = async (message: FirebaseMessagingTypes.RemoteMessage) => {
  const data = message.data as any;
  const notification = message.notification as any;

  // Create a channel (required for Android)
  const channelId = await notifee.createChannel({
    id: 'MetalRates',
    name: 'MetalRates',
    sound: 'default',
    importance: AndroidImportance.HIGH
  });

  // Display a notification
  notifee.displayNotification({
    title: notification?.title ?? data?.title ?? '',
    body: notification?.body ?? data?.body ?? '',
    android: {
      pressAction: {
        id: 'default'
        // launchActivity: 'default',
      },
      channelId,
      color: Colors.light.primary,
      smallIcon: 'logo_notification',
      importance: AndroidImportance.HIGH,
      sound: 'default'
    },
    ios: {
      sound: 'default'
    },
    id: message?.messageId // here
  });
};

export default function useNotification() {
  const [_, setPermission] = useState(false);
  const [fcmSubscription, setFcmSubscription] = useMMKVBoolean(MMKVKeys.fcmSubscription);

  useEffect(() => {
    // App launched, remove the badge count
    if (globalMetrics.isIos) {
      notifee.setBadgeCount(0);
    }
  }, []);

  useEffect(() => {
    return notifee.onForegroundEvent(({ type }) => {
      switch (type) {
        case EventType.PRESS: {
          if (globalMetrics.isIos) {
            notifee.decrementBadgeCount();
          }
          break;
        }
      }
    });
  }, []);

  const backgroundMessagingHandler = async (message: FirebaseMessagingTypes.RemoteMessage) => {
    // onMessageReceived(message);
    if (globalMetrics.isIos) {
      await notifee.incrementBadgeCount();
    }
  };

  // const getToken = async () => {
  //   const token = await messaging().getToken();
  //   console.log('token  fcm', token);
  // };

  const setMessaging = useCallback(() => {
    // Handles FCM messages when the application is alive/in the foreground.
    messaging().onMessage(onMessageReceived);
    // Handles FCM messages when the app is in the background or terminated.
    messaging().setBackgroundMessageHandler(backgroundMessagingHandler);
  }, []);

  // Subscribe to notifee events
  const notifeeBackgroundEvent = () => {
    notifee.onBackgroundEvent(async ({ type }) => {
      switch (type) {
        case EventType.DISMISSED:
          break;
        case EventType.PRESS:
          break;
      }
    });
  };

  const subscribeMessaging = () => {
    if (fcmSubscription) return;
    messaging()
      .subscribeToTopic('all')
      .then(() => {
        setFcmSubscription(true);
      })
      .catch((e) => {
        console.error('error all sub');
      });
  };

  const requestUserPermission = useCallback(async () => {
    if (Platform.OS === 'ios') {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;
      if (enabled) {
        try {
          // await getToken();
          subscribeMessaging();
          setMessaging();
          notifeeBackgroundEvent();
          setPermission(true);
        } catch (e) {
          console.error('error noti', e);
        }
      }
    } else {
      let authStatus = 'granted';
      if (Number(Platform.Version) >= 33) {
        authStatus = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
        );
      }
      if (authStatus === 'granted') {
        // await getToken();
        subscribeMessaging();
        setMessaging();
        notifeeBackgroundEvent();
        setPermission(true);
      }
    }
  }, []);

  useEffect(() => {
    requestUserPermission();
    //
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
