import { isEmpty } from 'lodash';
import { Linking, Platform } from 'react-native';
import Toast from 'react-native-toast-message';
import { ToastTypeEnum } from '@configs/ToastConfig';
import { Strings } from '@constants';

export enum LinkingType {
  EMAIL,
  PHONE,
  WHATSAPP,
  INSTAGRAM,
  TWITTER,
  FACEBOOK,
  STORE,
  WEBSITE,
  TIKTOK
}
export const APP_STORE_URL = 'apps.apple.com/us/app/ashiq-gold/id6756935334';
export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.ashiqgold';

// Get url prefix type for opening url
// Get id from facebook page : https://lookup-id.com/#
const getUrlFromType = (url: string, type: LinkingType): string => {
  switch (type) {
    case LinkingType.EMAIL: {
      return `mailto:${url}`;
    }
    case LinkingType.PHONE: {
      return `tel:${url}`;
    }
    case LinkingType.WEBSITE: {
      return `${url}`;
    }
    case LinkingType.TWITTER: {
      return `twitter://user?screen_name=${url}`;
    }
    case LinkingType.INSTAGRAM: {
      return `instagram://user?username=${url}`;
    }
    case LinkingType.TIKTOK: {
      return `tiktok://user?username=${url}`;
    }
    case LinkingType.FACEBOOK: {
      if (Platform.OS === 'android') {
        return `fb://page/${url}`;
      } else {
        return `fb://profile/${url}`;
      }
    }
    case LinkingType.WHATSAPP: {
      return `whatsapp://send?phone=${url}`;
    }
    case LinkingType.STORE: {
      if (Platform.OS === 'ios') {
        return `itms-apps://${url}`;
      }
      if (Platform.OS === 'android') {
        return url;
      }
      return '';
    }
    default:
      return '';
  }
};

export const openUrl = (url: string, type: LinkingType, fallbackUrl?: string) => {
  if (isEmpty(url) && fallbackUrl) {
    Linking.openURL(fallbackUrl);
    return;
  }
  let linkingUrl = getUrlFromType(url, type);
  console.log('linkingUrl', linkingUrl);
  try {
    Linking.canOpenURL(linkingUrl).then((supported: boolean) => {
      if (!supported) {
        //try to open not supported url in default browser
        if (fallbackUrl) {
          Linking.openURL(fallbackUrl);
        } else {
          Toast.show({
            text1: Strings.Error.linkingError,
            type: ToastTypeEnum.Error,
            visibilityTime: 2000
          });
        }
      } else {
        return Linking.openURL(linkingUrl);
      }
    });
  } catch (error) {
    console.error('Linking error', error);
  }
};
