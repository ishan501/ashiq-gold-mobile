import { StyleSheet } from 'react-native';
import fonts from '@assets/fonts';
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
      paddingHorizontal: horizontalScale(12),
      paddingVertical: verticalScale(8)
    },
    contentStyle: {
      borderRadius: moderateScale(8),
      flexGrow: 1,
      paddingHorizontal: horizontalScale(22),
      paddingVertical: verticalScale(12)
    },
    emptyList: {
      alignItems: 'center',
      flex: 1,
      justifyContent: 'center'
    },
    headerLiveRatesText: {
      alignSelf: 'center',
      color: colors.white,
      fontFamily: fonts.semiBold,
      fontSize: moderateScale(22),
      marginBottom: verticalScale(12),
      marginTop: verticalScale(12)
    },
    htmlBaseStyle: {
      color: colors.white,
      fontFamily: fonts.medium,
      fontSize: moderateScale(15)
    },
    text: {
      fontSize: moderateScale(15)
    }
  });

export default styles;
