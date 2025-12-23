import { StyleSheet } from 'react-native';
import Fonts from '@assets/fonts';
import { verticalScale, moderateScale, globalMetrics } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const applicationStyles = ({ colors, insets }: ThemeOptions) =>
  StyleSheet.create({
    tabBar: {
      paddingHorizontal: 6,
      backgroundColor: colors.greenBg,
      // borderTopEndRadius: moderateScale(16),
      // borderTopStartRadius: moderateScale(16),
      height: moderateScale(62) + (insets?.bottom ?? 0),
      justifyContent: 'center'
      // borderTopWidth: 1,
      // borderTopColor: colors.secondary
    },
    tabBarIcon: {
      marginTop: moderateScale(globalMetrics.isIos ? 12 : 8)
    },
    tabBarLabel: {
      fontFamily: Fonts.bold,
      fontSize: moderateScale(11, 0.6),
      paddingVertical: verticalScale(4)
    },
    tabBarLabelSelected: {
      fontSize: moderateScale(11, 0.6),
      color: colors.secondary,
      fontFamily: Fonts.bold
    },
    tabBarLabelUnSelected: {
      fontSize: moderateScale(10, 0.6),
      color: colors.white,
      fontFamily: Fonts.semiBold
    }
  });

export default applicationStyles;
