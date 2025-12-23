import { useEffect, useState } from 'react';
import { AppState, Platform, type AppStateStatus } from 'react-native';

/**
 * A app state hook prop type.
 * @param {UseAppStatePropsType} props - the props to pass to the hook
 */
type UseAppStatePropsType = {
  onChange?: (status: AppStateStatus) => void;
  onForeground?: () => void;
  onBackground?: () => void;
  onInactive?: () => void;
};

const isAndroid = Platform.OS === 'android';

/**
 * A app state hook that returns the current app state.
 * @param {UseAppStatePropsType} [settings] - the settings for the hook
 * @returns {AppStateStatus} - the current app state
 */
export default function useAppState(settings?: UseAppStatePropsType): AppStateStatus {
  const { onChange, onForeground, onBackground, onInactive }: UseAppStatePropsType = settings ?? {};
  const [firstTime, setFirstTime] = useState<boolean>(isAndroid);
  const [appState, setAppState] = useState<AppStateStatus>(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      (nextAppState: AppStateStatus): void => {
        if (nextAppState === 'active' && appState !== 'active') {
          onForeground?.();
        } else if (appState === 'active' && nextAppState.match(/background/)) {
          onBackground?.();
        } else if (appState === 'active' && nextAppState.match(/inactive/)) {
          onInactive?.();
        }
        setAppState(nextAppState);
        onChange?.(nextAppState);
      }
    );
    return () => subscription.remove();
  }, [onChange, onInactive, onForeground, onBackground, appState]);

  useEffect(() => {
    if (firstTime) {
      setFirstTime(false);
      onForeground?.();
    }
  }, [firstTime, onForeground]);

  return appState;
}
