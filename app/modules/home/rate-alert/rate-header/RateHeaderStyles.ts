import { StyleSheet } from 'react-native';
import Fonts from '@assets/fonts';
import { horizontalScale, moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    dropdown: {
      borderColor: colors.white,
      borderRadius: moderateScale(8, 0.6)
    },
    root: {
      justifyContent: 'center',
      backgroundColor: colors.transparent,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.white,
      paddingVertical: verticalScale(18),
      paddingHorizontal: horizontalScale(16)
      // alignItems: 'center'
    },
    metalText: {
      color: colors.secondary,
      fontFamily: Fonts.bold,
      marginBottom: verticalScale(8),
      fontSize: moderateScale(17)
    },
    currentPrice: {
      color: colors.white,
      fontFamily: Fonts.medium,
      fontSize: moderateScale(20)
    },
    itemRate: {
      // marginVertical: verticalScale(12),
      color: colors.white,
      fontFamily: Fonts.bold,
      fontSize: moderateScale(20)
    },
    priceContainer: { flexDirection: 'row', alignItems: 'center', marginTop: verticalScale(24) }
  });

export default styles;
