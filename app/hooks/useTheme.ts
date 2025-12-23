import { isEqual } from 'lodash';
import { useCallback, useMemo } from 'react';
import { useColorScheme, type ColorSchemeName } from 'react-native';
import { useMMKVString } from 'react-native-mmkv';
import { useSafeAreaInsets, type EdgeInsets } from 'react-native-safe-area-context';
import { MMKVKeys } from '@constants';
import { type ThemeMode, ThemeModeEnum, Colors } from '@theme';

export type ThemeOptions = {
  theme?: ThemeMode;
  colors: (typeof Colors)[ThemeMode];
  isDark?: boolean;
  insets?: EdgeInsets;
};

const useTheme = <T>(
  styleSheetFn?: ({ theme, colors, isDark, insets }: ThemeOptions) => T
): {
  isDark: boolean;
  theme: ThemeMode;
  styles: T;
  insets?: EdgeInsets;
  colors: (typeof Colors)[ThemeMode];
  changeTheme: (value: ThemeMode) => void;
} => {
  const insets: EdgeInsets = useSafeAreaInsets();
  const theme: ColorSchemeName = useColorScheme();
  const [themeMode, setThemeMode] = useMMKVString(MMKVKeys.themeMode);
  const currentThemeMode = useMemo<ThemeMode>(() => {
    return ThemeModeEnum.light;
    //TODO: only supports force light theme on app. To support dark theme return below code
    // eslint-disable-next-line no-unreachable
    return (
      isEqual(themeMode ?? ThemeModeEnum.system, ThemeModeEnum.system)
        ? theme ?? ThemeModeEnum.light
        : themeMode
    ) as ThemeMode;
  }, [theme, themeMode]);
  const isDark = useMemo<boolean>(
    () => currentThemeMode === ThemeModeEnum.dark,
    [currentThemeMode]
  );
  const styles = useMemo<T>(
    () =>
      (styleSheetFn?.({
        theme: currentThemeMode,
        insets,
        colors: Colors[currentThemeMode],
        isDark
      }) ?? {}) as T,
    [styleSheetFn, currentThemeMode, isDark, insets]
  );
  const changeTheme = useCallback<(value: ThemeMode) => void>(
    (value: ThemeMode) => {
      setThemeMode(value as string);
    },
    [setThemeMode]
  );

  return {
    isDark,
    theme: currentThemeMode,
    styles,
    insets,
    changeTheme,
    colors: Colors[currentThemeMode]
  };
};
export default useTheme;
