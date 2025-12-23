import messaging from '@react-native-firebase/messaging';
import { useMMKVString } from 'react-native-mmkv';
import { MMKVKeys } from '@constants';

export default function useFcmToken() {
  const [fcmToken, setFcmToken] = useMMKVString(MMKVKeys.fcmSubscription);

  const getToken = async () => {
    if (fcmToken) {
      return fcmToken;
    }
    try {
      let token = await messaging().getToken();
      if (token) {
        setFcmToken(token);
        return token;
      }
    } catch (e) {
      console.error('error token');
    }
  };

  return { getToken };
}
