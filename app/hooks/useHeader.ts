import {
  type Rect,
  useSafeAreaFrame,
  useSafeAreaInsets,
  type EdgeInsets
} from 'react-native-safe-area-context';
import { verticalScale, globalMetrics } from '@theme';

export function useStatusBarHeight(): number {
  const insets: EdgeInsets = useSafeAreaInsets();
  return insets.top;
}

export function useHeaderHeight(modalPresentation: boolean = false): number {
  const frame: Rect = useSafeAreaFrame();
  const statusBarHeight: number = useStatusBarHeight();
  let headerHeight: number;

  const isLandscape: boolean = frame.width > frame.height;

  if (globalMetrics.isIos) {
    if (globalMetrics.isPad) {
      if (modalPresentation) {
        headerHeight = 56;
      } else {
        headerHeight = 50;
      }
    } else {
      if (isLandscape) {
        headerHeight = 32;
      } else {
        if (modalPresentation) {
          headerHeight = 56;
        } else {
          headerHeight = 44;
        }
      }
    }
  } else if (globalMetrics.isAndroid) {
    headerHeight = 56;
  } else {
    headerHeight = 64;
  }

  return verticalScale(headerHeight) + statusBarHeight;
}
