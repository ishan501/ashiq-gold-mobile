import { Dimensions, Platform, type ScaledSize } from 'react-native';

let { width, height }: ScaledSize = Dimensions.get('window');

if (width > height) {
  [width, height] = [height, width];
}

const guidelineBaseWidth: number = 375;

const guidelineBaseHeight: number = 812;

const horizontalScale = (size: number): number => (width / guidelineBaseWidth) * size;

const verticalScale = (size: number): number => (height / guidelineBaseHeight) * size;

const moderateScale = (size: number, factor = 0.5): number =>
  size + (horizontalScale(size) - size) * factor;

type GlobalMetricsType = {
  isAndroid: boolean;
  isIos: boolean;
  isPad: boolean;
};

const globalMetrics: GlobalMetricsType = {
  isAndroid: Platform.OS === 'android',
  isIos: Platform.OS === 'ios',
  isPad: Platform.OS === 'ios' && Platform.isPad
};

export { globalMetrics, horizontalScale, verticalScale, moderateScale, width, height };
