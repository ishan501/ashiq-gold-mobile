import { useEffect, useRef } from 'react';
import { Alert, BackHandler, Platform } from 'react-native';
import SplashScreen from 'react-native-splash-screen';
import { type APIDispatch } from '@configs';
import { AppConst, ROUTES, Strings } from '@constants';
import { AppVersionResponse } from '@models';
import { LiveRatesActions, useAppDispatch } from '@redux-tl';
import { getCurrentVersion } from '@utils/CommonUtils';
import { APP_STORE_URL, LinkingType, PLAY_STORE_URL, openUrl } from '@utils/LinkingUtils';
import { navigateWithReplace } from '@utils/NavigatorUtil';

export default function useAppVersion() {
  const refAppVersionDispatch = useRef<APIDispatch<AppVersionResponse>>();
  const dispatch = useAppDispatch();

  useEffect(() => {
    refAppVersionDispatch.current = dispatch(
      LiveRatesActions.appVersionRequest({
        data: {
          api_token: AppConst.token,
          platform: Platform.OS,
          version: getCurrentVersion()
        }
      })
    );

    refAppVersionDispatch.current?.unwrap().then((data) => {
      if (data.forceUpdate) {
        SplashScreen.hide();
        Alert.alert(Strings.App.forceUpdate, Strings.App.updateToLatestVersion, [
          {
            text: Strings.App.update,
            onPress: () => {
              if (Platform.OS === 'android') {
                BackHandler?.exitApp?.();
                openUrl(PLAY_STORE_URL, LinkingType.STORE);
              } else {
                openUrl(APP_STORE_URL, LinkingType.STORE);
              }
            }
          }
        ]);
      } else {
        SplashScreen.hide();
        navigateWithReplace(ROUTES.Home);
      }
    });
  }, [dispatch]);
}
