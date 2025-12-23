import { StyleSheet } from 'react-native';
import Fonts from '@assets/fonts';
import { horizontalScale, moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    rootBgContainer: {
      flex: 1,
      backgroundColor: colors.primary
    },
    container: {
      borderRadius: moderateScale(12),
      marginBottom: verticalScale(8),
      paddingHorizontal: horizontalScale(16)
    },
    innerContainer: { paddingHorizontal: 0, paddingVertical: 0 },
    contentContainer: {
      borderRadius: moderateScale(16)
      // paddingVertical: verticalScale(18)
    },
    headerLiveRatesText: {
      alignSelf: 'center',
      color: colors.white,
      fontFamily: Fonts.baseRegular,
      fontSize: moderateScale(22),
      marginBottom: verticalScale(16)
    }
  });

export default styles;
