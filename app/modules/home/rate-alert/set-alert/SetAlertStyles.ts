import { StyleSheet } from 'react-native';
import Fonts from '@assets/fonts';
import { horizontalScale, moderateScale, verticalScale } from '@theme';
import type { ThemeOptions } from '@hooks/useTheme';

const styles = ({ colors }: ThemeOptions) =>
  StyleSheet.create({
    root: {
      justifyContent: 'center',
      paddingHorizontal: horizontalScale(16),
      marginTop: verticalScale(22)
      // alignItems: 'center'
    },
    metalText: {
      color: colors.secondary,
      fontFamily: Fonts.bold,
      marginBottom: verticalScale(16),
      fontSize: moderateScale(18),
      alignSelf: 'center'
    },
    submit: {
      width: '80%',
      alignSelf: 'center',
      marginTop: verticalScale(48),
      borderRadius: moderateScale(6)
    },
    currentPrice: {
      color: colors.white,
      fontFamily: Fonts.medium,
      fontSize: moderateScale(18)
    },
    input: {
      // height: '80%',
      // backgroundColor: colors.transparent,
      borderColor: colors.transparent,
      color: colors.white,
      textAlignVertical: 'center',
      textAlign: 'center',
      fontFamily: Fonts.semiBold,
      fontSize: moderateScale(18)
    },
    inputContainer: {
      flex: 1,
      // height: '80%',
      paddingHorizontal: horizontalScale(10),
      justifyContent: 'center'
    },
    rowContainer: {
      alignSelf: 'center',
      flexDirection: 'row',
      borderWidth: 1.5,
      borderColor: colors.white,
      borderRadius: moderateScale(8),
      width: horizontalScale(170),
      height: verticalScale(50),
      paddingHorizontal: horizontalScale(10),
      alignItems: 'center'
    }
  });

export default styles;
