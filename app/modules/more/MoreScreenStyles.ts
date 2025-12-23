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
      paddingBottom: verticalScale(8),
      paddingHorizontal: horizontalScale(12)
    },
    contentContainer: {
      borderRadius: moderateScale(8),
      paddingHorizontal: horizontalScale(12),
      paddingVertical: verticalScale(8),
      backgroundColor: colors.primary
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
