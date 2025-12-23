import { StyleSheet } from 'react-native';
import Fonts from '@assets/fonts';
import { horizontalScale, moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    container: {
      marginBottom: verticalScale(16),
      paddingHorizontal: horizontalScale(16),
      flex: 1
    },
    contentContainer: {
      paddingHorizontal: horizontalScale(18),
      paddingVertical: verticalScale(18),
      borderRadius: moderateScale(12)
    },
    headerLiveRatesText: {
      alignSelf: 'center',
      color: colors.white,
      fontFamily: Fonts.baseRegular,
      fontSize: moderateScale(22),
      marginBottom: verticalScale(16)
    },
    rootStyle: {
      flex: 1
    }
  });

export default styles;
