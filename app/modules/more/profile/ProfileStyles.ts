import { StyleSheet } from 'react-native';
import Fonts from '@assets/fonts';
import { horizontalScale, moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    container: {
      // backgroundColor: colors.black,
      backgroundColor: colors.primary,
      borderRadius: moderateScale(8),
      marginBottom: verticalScale(8),
      padding: horizontalScale(12)
    },
    emailText: {
      color: colors.white,
      fontFamily: Fonts.light,
      fontSize: moderateScale(13)
    },
    headerLiveRatesText: {
      alignSelf: 'center',
      color: colors.white,
      fontFamily: Fonts.baseRegular,
      fontSize: moderateScale(22),
      marginBottom: verticalScale(16)
    },
    nameText: {
      color: colors.white,
      fontFamily: Fonts.light,
      fontSize: moderateScale(20)
    },
    navIcon: {},
    row: {
      alignItems: 'center',
      flexDirection: 'row'
    },
    userDetailContainer: {
      flex: 1,
      // height: moderateScale(60),
      justifyContent: 'space-evenly',
      marginLeft: horizontalScale(12),
      marginRight: horizontalScale(6)
    }
  });

export default styles;
